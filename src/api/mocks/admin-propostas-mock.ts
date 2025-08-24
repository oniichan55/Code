import { http, HttpResponse } from "msw";

// Mock para /api/admin/propostas
export const getAdminPropostasMock = http.get("*/api/admin/propostas", () => {
  const mockPropostas = [
    {
      id: 1,
      userId: 1,
      amount: 5000.0,
      installments: 12,
      status: "APPROVED",
      createdAt: "2024-08-01T10:00:00Z",
      approvedAt: "2024-08-01T15:30:00Z",
    },
    {
      id: 2,
      userId: 2,
      amount: 3000.0,
      installments: 6,
      status: "PENDING",
      createdAt: "2024-08-15T14:20:00Z",
      approvedAt: null,
    },
    {
      id: 3,
      userId: 1,
      amount: 8000.0,
      installments: 24,
      status: "DENIED",
      createdAt: "2024-08-20T09:15:00Z",
      approvedAt: null,
    },
  ];

  return HttpResponse.json({
    success: true,
    data: mockPropostas,
    message: "Propostas carregadas com sucesso",
  });
});

// Mock para /auth/control-panel
export const getControlPanelMock = http.get("*/auth/control-panel", () => {
  return HttpResponse.json({
    success: true,
    data: {
      tabs: ["users", "cards", "reset-password", "reports", "logs"],
      permissions: ["ROLE_USER", "ROLE_ADMIN"],
    },
    message: "Control panel carregado com sucesso",
  });
});

// Mock para /auth/dashboard
export const getDashboardMock = http.get("*/auth/dashboard", () => {
  return HttpResponse.json({
    success: true,
    data: {
      user: "authenticated",
      role: ["ROLE_USER", "ROLE_ADMIN"],
    },
    message: "Dashboard carregado com sucesso",
  });
});
