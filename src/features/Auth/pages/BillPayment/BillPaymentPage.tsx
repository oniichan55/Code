import { Camera, Clock, QrCode } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AuthContainer } from "@/features/Auth/components/AuthContainer/AuthContainer";
import { useBillPayment } from "@/hook/useBillPayment";
import { cn } from "@/lib/utils";
import { formatCurrency, parseBoletoBarcode } from "@/utils/boletoParser";

import { BoletoConfirmationFlow } from "./components/BoletoConfirmationFlow";
import { ScannerCard } from "./components/ScannerCard";

interface PaymentData {
  barcode: string;
  amount: number;
  description: string;
  accountType: string;
  installments?: number;
  cardId?: string;
}

const BillPaymentPage = () => {
  const [barcodeInput, setBarcodeInput] = useState("");
  const [showManualInput, setShowManualInput] = useState(false);
  const [showConfirmationFlow, setShowConfirmationFlow] = useState(false);
  const [scannedBoletoData, setScannedBoletoData] = useState<any>(null);

  const { billPayments, isLoadingPayments, statistics, processarPagamento } = useBillPayment();

  const recentPayments = billPayments?.slice(0, 3) || [];

  const handleBarcodeDetected = (code: string, boletoData?: any) => {
    setBarcodeInput(code);
    if (boletoData && boletoData.isValid) {
      setScannedBoletoData(boletoData);
      setShowConfirmationFlow(true);
    } else {
      toast.error("Código de barras inválido. Tente novamente.");
    }
  };

  const handleManualSubmit = () => {
    if (!barcodeInput.trim()) {
      toast.error("Digite o código do boleto");
      return;
    }

    // Simular parsing do código manual
    try {
      const boletoData = parseBoletoBarcode(barcodeInput);

      if (boletoData.isValid) {
        setScannedBoletoData(boletoData);
        setShowConfirmationFlow(true);
        setShowManualInput(false);
      } else {
        toast.error("Código de boleto inválido");
      }
    } catch {
      toast.error("Erro ao processar código do boleto");
    }
  };

  const handleCloseFlow = () => {
    setShowConfirmationFlow(false);
    setShowManualInput(false);
    setBarcodeInput("");
    setScannedBoletoData(null);
  };

  const handleConfirmPayment = async (paymentData: PaymentData) => {
    try {
      // Montar payload conforme esperado pelo backend
      const payload = {
        barcode: paymentData.barcode,
        originalAmount: paymentData.amount,
        totalAmount: paymentData.amount, // Ajuste se houver juros
        installments: paymentData.installments || 1,
        installmentAmount: paymentData.amount / (paymentData.installments || 1),
        interestRate: 0, // Ajuste se houver juros
        firstDueDate: new Date().toISOString().slice(0, 10), // Ajuste se necessário
        cardId: paymentData.cardId ? Number(paymentData.cardId) : 0,
      };
      await processarPagamento(payload);
      toast.success(
        `Pagamento confirmado! ${paymentData.installments ? `Parcelado em ${paymentData.installments}x` : "À vista"}`,
      );
      handleCloseFlow();
    } catch (error) {
      console.error("Erro ao processar pagamento:", error);
      toast.error("Erro ao processar pagamento. Tente novamente.");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "APPROVED":
        return "text-green-600 bg-green-100";
      case "PENDING":
        return "text-yellow-600 bg-yellow-100";
      case "DENIED":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusText = (status: string) => {
    switch (status?.toUpperCase()) {
      case "APPROVED":
        return "Pago";
      case "PENDING":
        return "Pendente";
      case "DENIED":
        return "Recusado";
      case "PROCESSING":
        return "Processando";
      default:
        return "Pendente";
    }
  };

  return (
    <>
      <AuthContainer>
        <div className="min-h-screen bg-gray-50 pb-6">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <h1 className="text-xl font-semibold text-gray-900">Pagar Boletos</h1>
          </div>

          <div className="px-6 py-6 space-y-6">
            {/* Botão Principal de Scanner */}
            <div className="text-center space-y-4">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Camera className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-lg font-medium text-gray-900 mb-2">Escanear Boleto</h2>
                <p className="text-sm text-gray-500 mb-6">Aponte para o código de barras do boleto</p>

                <ScannerCard onScanSuccess={handleBarcodeDetected} disabled={showConfirmationFlow} simplified={true} />
              </div>

              {/* Opção Manual */}
              <Button
                variant="outline"
                onClick={() => setShowManualInput(!showManualInput)}
                className="text-blue-600 border-blue-200 hover:bg-blue-50"
              >
                <QrCode className="w-4 h-4 mr-2" />
                Digitar código manualmente
              </Button>

              {/* Input Manual */}
              {showManualInput && (
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-3">
                  <Input
                    placeholder="Digite os números do código de barras"
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value.replace(/\D/g, ""))}
                    className="text-center font-mono"
                    maxLength={44}
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowManualInput(false);
                        setBarcodeInput("");
                      }}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                    <Button
                      onClick={handleManualSubmit}
                      disabled={barcodeInput.length < 44}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      Confirmar
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Cards de Resumo */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="bg-white border-gray-100">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900">{statistics?.totalPaid || 0}</div>
                  <div className="text-xs text-gray-500">Pagamentos</div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-100">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {formatCurrency(statistics?.totalAmount || 0)}
                  </div>
                  <div className="text-xs text-gray-500">Total Pago</div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-100">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-600">{statistics?.totalPending || 0}</div>
                  <div className="text-xs text-gray-500">Pendentes</div>
                </CardContent>
              </Card>
            </div>

            {/* Histórico Compacto */}
            {recentPayments.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="px-4 py-3 border-b border-gray-100">
                  <h3 className="font-medium text-gray-900 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Pagamentos Recentes
                  </h3>
                </div>
                <div className="divide-y divide-gray-100">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className="px-4 py-3 flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{formatCurrency(payment.amount)}</div>
                        <div className="text-sm text-gray-500">
                          {new Date(payment.createdAt).toLocaleDateString("pt-BR")}
                          {payment.installments && payment.installments > 1 && ` • ${payment.installments}x`}
                        </div>
                      </div>
                      <div className={cn("px-2 py-1 rounded-full text-xs font-medium", getStatusColor(payment.status))}>
                        {getStatusText(payment.status)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-gray-100">
                  <Button variant="ghost" className="w-full text-blue-600 text-sm">
                    Ver todos os pagamentos
                  </Button>
                </div>
              </div>
            )}

            {/* Estado Vazio */}
            {recentPayments.length === 0 && !isLoadingPayments && (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-3">
                  <QrCode className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="font-medium text-gray-900 mb-1">Nenhum pagamento ainda</h3>
                <p className="text-sm text-gray-500">Escaneie seu primeiro boleto para começar</p>
              </div>
            )}
          </div>
        </div>
      </AuthContainer>

      {/* Modal de Confirmação */}
      {showConfirmationFlow && scannedBoletoData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <BoletoConfirmationFlow
            boletoData={scannedBoletoData}
            barcodeValue={barcodeInput}
            onBack={handleCloseFlow}
            onConfirm={handleConfirmPayment}
          />
        </div>
      )}
    </>
  );
};

export default BillPaymentPage;
