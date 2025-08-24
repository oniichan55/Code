import { http, HttpResponse } from "msw";

import { LogModel } from "@/features/Auth/Model/LogModel";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

export const getAllLogsMock: ResponseModelPagination<ResponseModelPaginationData<LogModel>> = {
  success: true,
  message: "Lista de registrations recuperada com sucesso",
  data: {
    content: [
      {
        id: "94dbb71d-191b-4566-8d75-3a3a538d46e3",
        sessionId: "5e2cc6d5-b918-491b-9534-be91bc1e5127",
        eventType: "click",
        details: "clique no botão 'Solicitar Empréstimo'",
        eventTimestamp: "2025-06-25T21:16:06.684282Z",
      },
      {
        id: "df633174-786f-40de-b447-60b538154802",
        sessionId: "5e2cc6d5-b918-491b-9534-be91bc1e5127",
        userId: 123,
        eventType: "click",
        details: "clique no botão 'Solicitar Empréstimo'",
        eventTimestamp: "2025-06-25T21:01:34.638371Z",
      },
      {
        id: "20112fc6-8cba-44b2-bffc-10dd90ccb114",
        sessionId: "c38f75f0-5b20-43b6-86ab-8bb1a9262940",
        eventType: "click",
        details: "clique no botão 'Solicitar Empréstimo'",
        eventTimestamp: "2025-06-25T20:43:04.942195Z",
      },
      {
        id: "3a4b5c6d-7e8f-9g0h-1i2j-3k4l5m6n7o8p",
        sessionId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        userId: 456,
        eventType: "login",
        details: "usuário fez login no sistema",
        eventTimestamp: "2025-06-25T19:30:00.000000Z",
      },
      {
        id: "9q8w7e6r-5t4y-3u2i-1o0p-9a8s7d6f5g4h",
        sessionId: "b2c3d4e5-f6g7-8901-bcde-f23456789012",
        eventType: "register",
        details: "novo usuário se registrou",
        eventTimestamp: "2025-06-25T18:45:00.000000Z",
      },
      {
        id: "1z2x3c4v-5b6n-7m8l-9k0j-1h2g3f4d5s6a",
        sessionId: "c3d4e5f6-g7h8-9012-cdef-345678901234",
        userId: 789,
        eventType: "error",
        details: "erro ao processar formulário",
        eventTimestamp: "2025-06-25T17:20:00.000000Z",
      },
      {
        id: "7q8w9e0r-1t2y-3u4i-5o6p-7a8s9d0f1g2h",
        sessionId: "d4e5f6g7-h8i9-0123-defg-456789012345",
        userId: 123,
        eventType: "logout",
        details: "usuário fez logout",
        eventTimestamp: "2025-06-25T16:15:00.000000Z",
      },
      {
        id: "3z4x5c6v-7b8n-9m0l-1k2j-3h4g5f6d7s8a",
        sessionId: "e5f6g7h8-i9j0-1234-efgh-567890123456",
        eventType: "click",
        details: "clique no botão 'Continuar'",
        eventTimestamp: "2025-06-25T15:10:00.000000Z",
      },
      {
        id: "9q0w1e2r-3t4y-5u6i-7o8p-9a0s1d2f3g4h",
        sessionId: "f6g7h8i9-j0k1-2345-fghi-678901234567",
        userId: 456,
        eventType: "submit",
        details: "formulário enviado com sucesso",
        eventTimestamp: "2025-06-25T14:05:00.000000Z",
      },
      {
        id: "5z6x7c8v-9b0n-1m2l-3k4j-5h6g7f8d9s0a",
        sessionId: "g7h8i9j0-k1l2-3456-ghij-789012345678",
        eventType: "view",
        details: "página de confirmação visualizada",
        eventTimestamp: "2025-06-25T13:00:00.000000Z",
      },
    ],
    currentPage: 0,
    pageSize: 10,
    totalItems: 25,
    totalPages: 3,
  },
};

export const getAllLogsHandler = http.get("/tracking", () => {
  return HttpResponse.json(getAllLogsMock);
});
