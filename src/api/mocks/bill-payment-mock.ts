import { http, HttpResponse } from "msw";

// Mock data para pagamentos de boleto
const mockBillPayments = [
  {
    id: 1,
    status: "APPROVED",
    externalTransactionId: "TXN123456789",
    barcode: "34191790010104351004791020150008291070026000",
    originalAmount: 150.0,
    totalAmount: 165.0,
    amount: 55.0,
    installments: 3,
    createdAt: "2025-08-20T10:30:00Z",
    dueDate: "2025-09-20",
    cardId: 1,
    userId: 1,
  },
  {
    id: 2,
    status: "PENDING",
    externalTransactionId: "TXN987654321",
    barcode: "34191790010104351004791020150008291070026001",
    originalAmount: 200.0,
    totalAmount: 220.0,
    amount: 73.33,
    installments: 3,
    createdAt: "2025-08-21T14:15:00Z",
    dueDate: "2025-09-21",
    cardId: 2,
    userId: 1,
  },
];

// POST /api/bill-payment/process - Processar pagamento
export const processBillPaymentMock = http.post("/api/bill-payment/process", async ({ request }) => {
  const billPaymentData = (await request.json()) as any;

  const newPayment = {
    id: mockBillPayments.length + 1,
    status: "APPROVED",
    externalTransactionId: `TXN${Date.now()}`,
    ...billPaymentData,
    createdAt: new Date().toISOString(),
    userId: 1,
  };

  mockBillPayments.push(newPayment);

  return HttpResponse.json({
    success: true,
    data: newPayment,
    message: "Pagamento aprovado! Suas parcelas foram criadas com sucesso.",
  });
});

// GET /api/bill-payment/my-payments - Listar pagamentos do usuário
export const getMyBillPaymentsMock = http.get("/api/bill-payment/my-payments", () => {
  return HttpResponse.json({
    success: true,
    data: mockBillPayments,
    message: `Encontrados ${mockBillPayments.length} pagamentos`,
  });
});

// GET /api/bill-payment/my-payments/{status} - Listar por status
export const getMyBillPaymentsByStatusMock = http.get("/api/bill-payment/my-payments/:status", ({ params }) => {
  const { status } = params;
  if (!status || Array.isArray(status)) {
    return HttpResponse.json(
      {
        success: false,
        errors: {
          message: "Status inválido",
          details: "Status deve ser uma string válida",
        },
      },
      { status: 400 },
    );
  }

  const filteredPayments = mockBillPayments.filter((p) => p.status === (status as string).toUpperCase());

  return HttpResponse.json({
    success: true,
    data: filteredPayments,
    message: `Encontrados ${filteredPayments.length} pagamentos com status ${status}`,
  });
});

// GET /api/bill-payment/{paymentId} - Buscar pagamento específico
export const getBillPaymentByIdMock = http.get("/api/bill-payment/:paymentId", ({ params }) => {
  const { paymentId } = params;
  const payment = mockBillPayments.find((p) => p.id === parseInt(paymentId as string));

  if (!payment) {
    return HttpResponse.json(
      {
        success: false,
        errors: {
          message: "Pagamento não encontrado",
          details: `Pagamento com ID ${paymentId} não encontrado`,
        },
      },
      { status: 404 },
    );
  }

  return HttpResponse.json({
    success: true,
    data: payment,
    message: "Pagamento encontrado com sucesso",
  });
});

// GET /api/bill-payment/statistics - Estatísticas
export const getBillPaymentStatsMock = http.get("/api/bill-payment/statistics", () => {
  const approvedPayments = mockBillPayments.filter((p) => p.status === "APPROVED");
  const pendingPayments = mockBillPayments.filter((p) => p.status === "PENDING");

  return HttpResponse.json({
    success: true,
    data: {
      totalPaid: approvedPayments.length,
      totalAmount: mockBillPayments.reduce((sum, p) => sum + p.totalAmount, 0),
      totalPending: pendingPayments.length,
      totalApproved: approvedPayments.length,
      totalDenied: mockBillPayments.filter((p) => p.status === "DENIED").length,
      totalCancelled: mockBillPayments.filter((p) => p.status === "CANCELLED").length,
    },
    message: "Estatísticas calculadas com sucesso",
  });
});

// PUT /api/bill-payment/installment/{installmentId}/mark-paid - Marcar parcela como paga
export const markInstallmentAsPaidMock = http.put(
  "/api/bill-payment/installment/:installmentId/mark-paid",
  ({ params }) => {
    const { installmentId } = params;

    if (!installmentId || Array.isArray(installmentId)) {
      return HttpResponse.json(
        {
          success: false,
          errors: {
            message: "ID da parcela inválido",
            details: "ID da parcela deve ser um número válido",
          },
        },
        { status: 400 },
      );
    }

    return HttpResponse.json({
      success: true,
      data: {
        installmentId: installmentId,
        status: "PAID",
        paidAt: new Date().toISOString(),
      },
      message: "Parcela marcada como paga com sucesso",
    });
  },
);
