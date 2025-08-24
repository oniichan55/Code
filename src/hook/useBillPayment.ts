import axios from "axios";
import { useState } from "react";

export interface BillPaymentPayload {
  barcode: string;
  originalAmount: number;
  totalAmount: number;
  installments: number;
  installmentAmount: number;
  interestRate: number;
  firstDueDate: string; // YYYY-MM-DD
  cardId: number;
}
export interface BillPaymentResponse {
  success: boolean;
  message?: string;
  data?: any;
  error?: {
    code: string;
    message: string;
    details?: string;
  };
}
export function validarDadosPagamento(dados: BillPaymentPayload): string[] {
  const erros: string[] = [];
  const codigoLimpo = dados.barcode.replace(/[^0-9]/g, "");
  if (codigoLimpo.length < 47 || codigoLimpo.length > 48) {
    erros.push("Código de barras inválido");
  }
  if (dados.originalAmount < 10) {
    erros.push("Valor mínimo: R$ 10,00");
  }
  if (dados.originalAmount > 50000) {
    erros.push("Valor máximo: R$ 50.000,00");
  }
  if (dados.installments < 1 || dados.installments > 24) {
    erros.push("Número de parcelas deve ser entre 1 e 24");
  }
  const hoje = new Date();
  const primeiraParcela = new Date(dados.firstDueDate);
  if (primeiraParcela <= hoje) {
    erros.push("Data da primeira parcela deve ser futura");
  }
  return erros;
}

// Hook para pagamento de boletos
export function useBillPayment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [response, setResponse] = useState<BillPaymentResponse | null>(null);
  // Mock: lista de pagamentos recentes
  const [billPayments] = useState<any[]>([]);
  const [isLoadingPayments] = useState(false);
  const [statistics] = useState<{ totalPaid: number; totalAmount: number; totalPending: number }>({
    totalPaid: 0,
    totalAmount: 0,
    totalPending: 0,
  });

  async function processarPagamento(payload: BillPaymentPayload) {
    setLoading(true);
    setError(null);
    setSuccess(null);
    setResponse(null);
    try {
      // Montar payload conforme backend espera
      const requestPayload = {
        ...payload,
        cardId: typeof payload.cardId === "string" ? Number(payload.cardId) : payload.cardId,
      };
      const { data } = await axios.post<BillPaymentResponse>("/api/bill-payment/process", requestPayload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwt_token")}`,
          "Content-Type": "application/json",
        },
      });
      setResponse(data);
      if (data.success) {
        setSuccess(data.message || "Solicitação de parcelamento enviada com sucesso!");
      } else {
        setError(data.error?.message || "Erro ao solicitar parcelamento");
      }
      return data;
    } catch (err: any) {
      setError(err?.response?.data?.error?.message || "Erro de conexão com o servidor");
      return {
        success: false,
        error: { message: err?.response?.data?.error?.message || "Erro de conexão com o servidor", code: "NETWORK" },
      };
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    error,
    success,
    response,
    processarPagamento,
    validarDadosPagamento,
    billPayments,
    isLoadingPayments,
    statistics,
  };
}
