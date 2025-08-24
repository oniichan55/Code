import React from "react";
import { ArrowLeft, CreditCard, FileText, Trash2, User } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSelect } from "@/components/ui/CardSelect";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUserCards } from "@/hook/useUserCards";
import { BoletoData, formatCurrency } from "@/utils/boletoParser";

interface BoletoConfirmationFlowProps {
  boletoData: BoletoData;
  barcodeValue: string;
  onBack: () => void;
  onConfirm: (paymentData: PaymentData) => void;
}
interface PaymentData {
  barcode: string;
  amount: number;
  description: string;
  accountType: string;
  installments?: number;
  cardId?: string;
}
// The rest of the file remains unchanged

export function BoletoConfirmationFlow({ boletoData, barcodeValue, onBack, onConfirm }: BoletoConfirmationFlowProps) {
  const [step, setStep] = useState<"details" | "simulation">("details");
  const [description, setDescription] = useState("");
  const [accountType, setAccountType] = useState("current"); // current, savings
  const [installments, setInstallments] = useState(1);
  // Buscar cartões reais do usuário
  const { cards: userCards, loading: loadingCards, error: errorCards } = useUserCards();
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  // Atualiza cartão selecionado quando cartões carregam
  React.useEffect(() => {
    if (userCards.length > 0 && !selectedCardId) {
      setSelectedCardId(userCards[0].id);
    }
  }, [userCards, selectedCardId]);

  const handleClearCode = () => {
    onBack();
  };

  const handleAdvance = () => {
    setStep("simulation");
  };

  const handleConfirmPayment = () => {
    if (!selectedCardId) {
      alert("Selecione um cartão para parcelamento.");
      return;
    }
    const paymentData: PaymentData = {
      barcode: barcodeValue,
      amount: boletoData.amount,
      description,
      accountType,
      installments: installments > 1 ? installments : undefined,
      cardId: selectedCardId,
    };
    onConfirm(paymentData);
  };

  if (step === "details") {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            Confirmar Boleto
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Código de Barras */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Código de Barras</Label>
            <div className="relative">
              <div className="bg-gray-50 p-3 rounded-lg border font-mono text-sm break-all">{barcodeValue}</div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearCode}
                className="absolute top-1 right-1 h-8 w-8 p-0 hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          </div>

          {/* Informações do Boleto */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
            <h4 className="font-medium text-blue-800 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Informações do Boleto
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Valor:</span>
                <span className="font-semibold text-lg text-green-600">{formatCurrency(boletoData.amount)}</span>
              </div>

              {boletoData.recipientName && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Banco:</span>
                  <span className="font-medium">{boletoData.recipientName}</span>
                </div>
              )}

              {boletoData.dueDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Vencimento:</span>
                  <span>{boletoData.dueDate.toLocaleDateString("pt-BR")}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-600">Código do Banco:</span>
                <span className="font-mono">{boletoData.bankCode}</span>
              </div>
            </div>
          </div>

          {/* Tipo de Conta */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <User className="h-4 w-4" />
              Conta para Débito
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={accountType === "current" ? "default" : "outline"}
                size="sm"
                onClick={() => setAccountType("current")}
                className="text-xs"
              >
                Conta Corrente
              </Button>
              <Button
                variant={accountType === "savings" ? "default" : "outline"}
                size="sm"
                onClick={() => setAccountType("savings")}
                className="text-xs"
              >
                Poupança
              </Button>
            </div>
          </div>

          {/* Descrição */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Descrição (Opcional)
            </Label>
            <Textarea
              id="description"
              placeholder="Ex: Conta de luz, Financiamento, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={100}
              className="min-h-[80px]"
            />
            <div className="text-xs text-gray-500 text-right">{description.length}/100</div>
          </div>

          {/* Botão Avançar */}
          <Button
            onClick={handleAdvance}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            size="lg"
          >
            Avançar
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Step: simulation
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setStep("details")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          Forma de Pagamento
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Resumo do Boleto */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-gray-800">Resumo do Pagamento</h4>
          <div className="text-sm space-y-1">
            <div className="flex justify-between">
              <span>Valor do boleto:</span>
              <span className="font-semibold">{formatCurrency(boletoData.amount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Conta:</span>
              <span>{accountType === "current" ? "Conta Corrente" : "Poupança"}</span>
            </div>
            {description && (
              <div className="flex justify-between">
                <span>Descrição:</span>
                <span className="truncate max-w-32">{description}</span>
              </div>
            )}
          </div>
        </div>

        {/* Opções de Parcelamento */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Como deseja pagar?
          </Label>
          <div className="space-y-2">
            {/* À vista */}
            <div
              onClick={() => setInstallments(1)}
              className={`p-3 border rounded-lg cursor-pointer transition-all ${
                installments === 1 ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-sm">À vista</div>
                  <div className="text-xs text-gray-600">Sem juros</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">{formatCurrency(boletoData.amount)}</div>
                </div>
              </div>
            </div>
            {/* Parcelado em 2x */}
            {boletoData.amount >= 100 && (
              <div
                onClick={() => setInstallments(2)}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  installments === 2 ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-sm">2x sem juros</div>
                    <div className="text-xs text-gray-600">2 parcelas mensais</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">2x {formatCurrency(boletoData.amount / 2)}</div>
                  </div>
                </div>
              </div>
            )}
            {/* Parcelado em 3x */}
            {boletoData.amount >= 150 && (
              <div
                onClick={() => setInstallments(3)}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  installments === 3 ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-sm">3x com juros</div>
                    <div className="text-xs text-gray-600">Taxa de 2,5% a.m.</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">3x {formatCurrency((boletoData.amount * 1.075) / 3)}</div>
                    <div className="text-xs text-gray-500">Total: {formatCurrency(boletoData.amount * 1.075)}</div>
                  </div>
                </div>
              </div>
            )}
            {/* Parcelado em 6x */}
            {boletoData.amount >= 300 && (
              <div
                onClick={() => setInstallments(6)}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  installments === 6 ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-sm">6x com juros</div>
                    <div className="text-xs text-gray-600">Taxa de 3,2% a.m.</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">6x {formatCurrency((boletoData.amount * 1.192) / 6)}</div>
                    <div className="text-xs text-gray-500">Total: {formatCurrency(boletoData.amount * 1.192)}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Seletor de cartão */}
        <CardSelect
          cards={userCards}
          value={selectedCardId}
          onChange={setSelectedCardId}
          loading={loadingCards}
          error={errorCards}
        />

        {/* Informações importantes */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <div className="text-sm text-amber-800">
            <p className="font-medium mb-1">⚠️ Importante:</p>
            <ul className="text-xs space-y-1 list-disc list-inside">
              <li>O valor será debitado da sua conta imediatamente</li>
              <li>Não é possível cancelar após confirmar o pagamento</li>
              {installments > 1 && <li>As parcelas serão debitadas mensalmente da sua conta</li>}
            </ul>
          </div>
        </div>

        {/* Botão Confirmar */}
        <Button
          onClick={handleConfirmPayment}
          className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          size="lg"
        >
          {installments === 1
            ? `Solicitar parcelamento de ${formatCurrency(boletoData.amount)}`
            : installments === 2
              ? `Solicitar 2x de ${formatCurrency(boletoData.amount / 2)}`
              : installments === 3
                ? `Solicitar 3x de ${formatCurrency((boletoData.amount * 1.075) / 3)}`
                : `Solicitar 6x de ${formatCurrency((boletoData.amount * 1.192) / 6)}`}
        </Button>
      </CardContent>
    </Card>
  );
}
