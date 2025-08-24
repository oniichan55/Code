export interface BillPaymentRequest {
  barcode: string;
  originalAmount: number;
  totalAmount: number;
  installments: number;
  installmentAmount: number;
  interestRate: number;
  firstDueDate: string;
  cardId: number;
}

export interface BillPaymentResponse {
  id: string;
  status: "pending" | "approved" | "denied" | "processing";
  transactionId: string;
  barcode: string;
  originalAmount: number;
  totalAmount: number;
  amount: number;
  installments: number;
  installments_number: number;
  createdAt: string;
  created_at: string;
  due_date: string;
}

export interface InstallmentPlan {
  id: number;
  installmentNumber: number;
  amount: number;
  dueDate: string;
  status: "PENDING" | "PAID" | "OVERDUE" | "CANCELLED";
}

export interface InstallmentOption {
  installments: number;
  installmentAmount: number;
  totalAmount: number;
  interestRate: number;
  firstDueDate: string;
}

export interface Card {
  id: string; // Manter como string para consistência no frontend
  cardholderName: string;
  last4: string;
  expiryDate: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: number;
}
