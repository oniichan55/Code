import axios from "axios";

import { ApiResponse, BillPaymentRequest, BillPaymentResponse, Card } from "../types/billPayment";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para adicionar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para tratar erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    throw error;
  },
);

export const billPaymentApi = {
  // Processar pagamento
  processBillPayment: async (data: BillPaymentRequest): Promise<ApiResponse<BillPaymentResponse>> => {
    const response = await api.post("/api/bill-payment/process", data);
    return response.data;
  },

  // Buscar meus pagamentos
  getMyBillPayments: async (): Promise<ApiResponse<BillPaymentResponse[]>> => {
    const response = await api.get("/api/bill-payment/my-payments");
    return response.data;
  },

  // Buscar pagamentos por status
  getMyBillPaymentsByStatus: async (status: string): Promise<ApiResponse<BillPaymentResponse[]>> => {
    const response = await api.get(`/api/bill-payment/my-payments/${status}`);
    return response.data;
  },

  // Buscar pagamento por ID
  getBillPaymentById: async (paymentId: number): Promise<ApiResponse<BillPaymentResponse>> => {
    const response = await api.get(`/api/bill-payment/${paymentId}`);
    return response.data;
  },

  // Estatísticas
  getPaymentStatistics: async (): Promise<ApiResponse<any>> => {
    const response = await api.get("/api/bill-payment/statistics");
    return response.data;
  },

  // Buscar cartões
  getCards: async (): Promise<ApiResponse<Card[]>> => {
    const response = await api.get("/api/cards");
    return response.data;
  },

  // Adicionar cartão
  addCard: async (cardData: any): Promise<ApiResponse<Card>> => {
    const response = await api.post("/api/cards", cardData);
    return response.data;
  },
};
