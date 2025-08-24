// src/pages/PaginaDePagamentos.tsx

import { AlertCircle, CreditCard } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Toast } from "@/components/ui/toast";
// Importe os seus componentes. Ajuste os caminhos se necessário.
import { BarcodeInputCard } from "@/features/Auth/pages/BillPayment/components/BarcodeInputCard";
import { BoletoConfirmationFlow } from "@/features/Auth/pages/BillPayment/components/BoletoConfirmationFlow";
import { PaymentItem } from "@/features/Auth/pages/BillPayment/components/PaymentItem";
import { ScannerCard } from "@/features/Auth/pages/BillPayment/components/ScannerCard";
import { StatCard } from "@/features/Auth/pages/BillPayment/components/stat-card";
import { BillPaymentPayload, useBillPayment } from "@/hook/useBillPayment";
import { BoletoData, parseBoletoBarcode } from "@/utils/boletoParser";

// Definições de tipo para os dados (coloque em um arquivo de tipos se preferir)

interface PaymentData {
  barcode: string;
  amount: number;
  description: string;
  accountType: string;
  installments?: number;
}

export function PaginaDePagamentos() {
  const navigate = useNavigate();
  const {
    loading: isProcessing,
    error: paymentError,
    success: paymentSuccess,
    processarPagamento,
    validarDadosPagamento: validar,
  } = useBillPayment();
  // Estado para controlar qual etapa do fluxo estamos exibindo
  const [etapa, setEtapa] = useState<"inicial" | "confirmacao">("inicial");
  const [dadosBoleto, setDadosBoleto] = useState<BoletoData | null>(null);
  const [codigoDeBarras, setCodigoDeBarras] = useState<string>("");

  // Função chamada quando o scanner tem sucesso
  const handleScanSuccess = (code: string, boletoData: BoletoData) => {
    console.log("Sucesso no scan! Navegando para confirmação...");
    setCodigoDeBarras(code);
    setDadosBoleto(boletoData);
    setEtapa("confirmacao"); // Muda a tela!
  };

  // Função para lidar com a submissão do código digitado
  const handleManualSubmit = () => {
    const boletoData = parseBoletoBarcode(codigoDeBarras);
    if (boletoData.isValid) {
      handleScanSuccess(codigoDeBarras, boletoData);
    } else {
      alert("Código de barras inválido. Por favor, verifique.");
    }
  };

  // Função para confirmar e enviar o pagamento real
  const handleConfirmPayment = async (paymentData: PaymentData) => {
    if (!dadosBoleto) return;

    // Simulação de cálculo de juros e parcelas (ajuste conforme sua lógica real)
    let totalAmount = paymentData.amount;
    let installmentAmount = paymentData.amount;
    let interestRate = 0;
    if (paymentData.installments === 2) {
      totalAmount = paymentData.amount;
      installmentAmount = paymentData.amount / 2;
      interestRate = 0;
    } else if (paymentData.installments === 3) {
      totalAmount = paymentData.amount * 1.075;
      installmentAmount = totalAmount / 3;
      interestRate = 7.5;
    } else if (paymentData.installments === 6) {
      totalAmount = paymentData.amount * 1.192;
      installmentAmount = totalAmount / 6;
      interestRate = 19.2;
    }

    // Data da primeira parcela = vencimento do boleto (ajuste se necessário)
    const firstDueDate = dadosBoleto.dueDate ? dadosBoleto.dueDate.toISOString().slice(0, 10) : "";

    const payload: BillPaymentPayload = {
      barcode: paymentData.barcode,
      originalAmount: paymentData.amount,
      totalAmount,
      installments: paymentData.installments || 1,
      installmentAmount,
      interestRate,
      firstDueDate,
      cardId: 1, // TODO: pegar o cartão selecionado do usuário
    };

    // Validação client-side
    const erros = validar(payload);
    if (erros.length > 0) {
      alert(erros.join("\n"));
      return;
    }

    const result = await processarPagamento(payload);
    if (result.success && "data" in result && result.data?.id) {
      setTimeout(() => {
        navigate(`/payment-confirmation/${result.data.id}`);
      }, 1000);
    }
  };

  // Função para o botão "Voltar" na tela de confirmação
  const handleBack = () => {
    setEtapa("inicial");
    setDadosBoleto(null);
    setCodigoDeBarras("");
  };

  return (
    <div className="container mx-auto max-w-2xl py-8 px-4">
      {isProcessing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-lg flex flex-col items-center gap-4">
            <span className="text-lg font-medium">Processando pagamento...</span>
            <div className="loader border-4 border-blue-200 border-t-blue-600 rounded-full w-10 h-10 animate-spin" />
          </div>
        </div>
      )}
      {/* Toast de sucesso */}
      {paymentSuccess && <Toast message={paymentSuccess} type="success" onClose={() => {}} />}
      {/* Toast de erro */}
      {paymentError && <Toast message={paymentError} type="error" onClose={() => {}} />}
      {etapa === "inicial" && (
        <div className="space-y-6">
          {/* Seção de Resumo com StatCards */}
          <Card className="bg-gradient-card border-0">
            <CardHeader>
              <CardTitle>Resumo Financeiro</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StatCard title="Total Parcelado" value="R$ 1.234,56" icon={CreditCard} variant="pending" />
              <StatCard title="Boletos Pendentes" value="3" icon={AlertCircle} variant="warning" />
            </CardContent>
          </Card>

          {/* Seção de Ações de Pagamento */}
          <Card className="bg-gradient-card border-0">
            <CardHeader>
              <CardTitle>Pagar Contas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ScannerCard onScanSuccess={handleScanSuccess} simplified />
              <div className="text-center text-sm text-muted-foreground">ou</div>
              <BarcodeInputCard value={codigoDeBarras} onChange={setCodigoDeBarras} onSubmit={handleManualSubmit} />
            </CardContent>
          </Card>

          {/* Seção de Histórico */}
          <Card className="bg-gradient-card border-0">
            <CardHeader>
              <CardTitle>Últimos Pagamentos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <PaymentItem
                status="APPROVED"
                amount={150.7}
                installments={1}
                date="22/08/2025"
                description="Conta de Internet"
              />
              <PaymentItem status="PENDING" amount={345.0} installments={3} date="21/08/2025" description="Faculdade" />
              <PaymentItem
                status="DENIED"
                amount={88.9}
                installments={1}
                date="20/08/2025"
                description="Conta de Água"
              />
            </CardContent>
          </Card>
        </div>
      )}

      {etapa === "confirmacao" && dadosBoleto && (
        <BoletoConfirmationFlow
          boletoData={dadosBoleto}
          barcodeValue={codigoDeBarras}
          onBack={handleBack}
          onConfirm={handleConfirmPayment}
        />
      )}
    </div>
  );
}
