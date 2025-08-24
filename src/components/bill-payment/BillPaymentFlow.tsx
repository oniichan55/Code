import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarcodeInput } from "@/components/ui/barcode-input";
import { InstallmentSelector, InstallmentOption } from "@/components/ui/installment-selector";
import { CardSelector } from "@/components/ui/card-selector";
import { PaymentProcessing } from "./PaymentProcessing";
import { PaymentResult } from "./PaymentResult";
import { useBillPayment } from "@/hook/useBillPayment";
import { parseBoletoBarcode, BoletoData } from "@/utils/boletoParser";
import { formatCurrency } from "@/lib/formats";

type FlowStep = "input" | "confirmation" | "processing" | "result";

interface BillPaymentFlowProps {
  onBack?: () => void;
}

export function BillPaymentFlow({ onBack }: BillPaymentFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>("input");
  const [barcode, setBarcode] = useState("");
  const [boletoData, setBoletoData] = useState<BoletoData | null>(null);
  const [selectedInstallments, setSelectedInstallments] = useState<number | null>(null);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<InstallmentOption | null>(null);
  const [paymentResult, setPaymentResult] = useState<any>(null);

  const { processarPagamento, loading, error } = useBillPayment();

  // Simular opções de parcelamento baseadas no valor do boleto
  const generateInstallmentOptions = (originalAmount: number): InstallmentOption[] => {
    const today = new Date();
    const firstDueDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 dias

    return [
      {
        installments: 1,
        installmentAmount: originalAmount,
        totalAmount: originalAmount,
        interestRate: 0,
        firstDueDate: firstDueDate.toISOString().split('T')[0],
      },
      {
        installments: 2,
        installmentAmount: originalAmount / 2,
        totalAmount: originalAmount,
        interestRate: 0,
        firstDueDate: firstDueDate.toISOString().split('T')[0],
      },
      {
        installments: 3,
        installmentAmount: (originalAmount * 1.075) / 3,
        totalAmount: originalAmount * 1.075,
        interestRate: 7.5,
        firstDueDate: firstDueDate.toISOString().split('T')[0],
      },
      {
        installments: 6,
        installmentAmount: (originalAmount * 1.192) / 6,
        totalAmount: originalAmount * 1.192,
        interestRate: 19.2,
        firstDueDate: firstDueDate.toISOString().split('T')[0],
      },
    ];
  };

  const handleBarcodeSubmit = () => {
    const parsedData = parseBoletoBarcode(barcode);
    if (!parsedData.isValid) {
      alert("Código de barras inválido!");
      return;
    }
    
    setBoletoData(parsedData);
    setCurrentStep("confirmation");
  };

  const handleInstallmentSelect = (option: InstallmentOption) => {
    setSelectedInstallments(option.installments);
    setSelectedOption(option);
  };

  const handleConfirmPayment = async () => {
    if (!boletoData || !selectedOption || !selectedCardId) return;

    setCurrentStep("processing");

    const payload = {
      barcode: barcode.replace(/\D/g, ""),
      originalAmount: boletoData.amount,
      totalAmount: selectedOption.totalAmount,
      installments: selectedOption.installments,
      installmentAmount: selectedOption.installmentAmount,
      interestRate: selectedOption.interestRate,
      firstDueDate: selectedOption.firstDueDate,
      cardId: parseInt(selectedCardId),
    };

    try {
      const result = await processarPagamento(payload);
      setPaymentResult(result);
      setCurrentStep("result");
    } catch (err) {
      console.error("Erro no pagamento:", err);
      setCurrentStep("confirmation");
    }
  };

  const installmentOptions = boletoData ? generateInstallmentOptions(boletoData.amount) : [];

  const renderStepContent = () => {
    switch (currentStep) {
      case "input":
        return (
          <div className="space-y-6">
            <BarcodeInput
              value={barcode}
              onChange={setBarcode}
              onSubmit={handleBarcodeSubmit}
              loading={loading}
            />
          </div>
        );

      case "confirmation":
        return (
          <div className="space-y-6">
            {/* Resumo do Boleto */}
            {boletoData && (
              <Card>
                <CardHeader>
                  <CardTitle>Dados do Boleto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Valor:</span>
                    <span className="font-semibold">{formatCurrency(boletoData.amount)}</span>
                  </div>
                  {boletoData.dueDate && (
                    <div className="flex justify-between">
                      <span>Vencimento:</span>
                      <span>{boletoData.dueDate.toLocaleDateString('pt-BR')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Código:</span>
                    <span className="font-mono text-sm">{barcode}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Seleção de Parcelas */}
            <InstallmentSelector
              options={installmentOptions}
              selectedInstallments={selectedInstallments}
              onSelect={handleInstallmentSelect}
            />

            {/* Seleção de Cartão */}
            {selectedInstallments && (
              <CardSelector
                selectedCardId={selectedCardId}
                onSelectCard={setSelectedCardId}
              />
            )}

            {/* Botões de Ação */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setCurrentStep("input")}
                className="flex-1"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              <Button
                onClick={handleConfirmPayment}
                disabled={!selectedInstallments || !selectedCardId || loading}
                className="flex-1"
              >
                {loading ? "Processando..." : "Confirmar Pagamento"}
              </Button>
            </div>
          </div>
        );

      case "processing":
        return (
          <PaymentProcessing
            selectedCard={selectedCardId}
            onComplete={(result) => {
              setPaymentResult(result);
              setCurrentStep("result");
            }}
            onBack={() => setCurrentStep("confirmation")}
            onClose={() => setCurrentStep("input")}
          />
        );

      case "result":
        return (
          <PaymentResult
            result={paymentResult}
            onNewPayment={() => {
              setCurrentStep("input");
              setBarcode("");
              setBoletoData(null);
              setSelectedInstallments(null);
              setSelectedCardId(null);
              setSelectedOption(null);
              setPaymentResult(null);
            }}
            onClose={() => {
              // Implementar fechamento se necessário
              if (onBack) onBack();
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Header com botão de voltar */}
      <div className="flex items-center gap-4 mb-6">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        <div>
          <h1 className="text-2xl font-bold">Parcelar Boleto</h1>
          <p className="text-muted-foreground">
            {currentStep === "input" && "Digite ou escaneie o código de barras"}
            {currentStep === "confirmation" && "Confirme os dados do pagamento"}
            {currentStep === "processing" && "Processando seu pagamento"}
            {currentStep === "result" && "Pagamento realizado"}
          </p>
        </div>
      </div>

      {/* Indicador de Progresso */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-2">
          {["input", "confirmation", "processing", "result"].map((step, index) => {
            const isActive = currentStep === step;
            const isCompleted = ["input", "confirmation", "processing", "result"].indexOf(currentStep) > index;
            
            return (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : isCompleted
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </div>
                {index < 3 && (
                  <div
                    className={`w-8 h-0.5 mx-2 ${
                      isCompleted ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Conteúdo da Etapa */}
      {renderStepContent()}

      {/* Exibir erro se houver */}
      {error && (
        <Card className="mt-4 border-destructive">
          <CardContent className="p-4">
            <p className="text-destructive text-sm">{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}