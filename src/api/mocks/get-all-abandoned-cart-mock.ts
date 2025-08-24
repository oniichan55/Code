import { http, HttpResponse } from "msw";

import { AbandonedCartModel } from "@/features/Auth/Model/AbandonedCartModel";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

export const getAllAbandonedCartMock = http.get<
  never,
  never,
  ResponseModelPagination<ResponseModelPaginationData<AbandonedCartModel>>
>(`*/registration`, ({ request }) => {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "0");
  const size = parseInt(url.searchParams.get("size") || "10");

  const mockData = [
    {
      id: 1,
      fullname: "John Doe",
      email: "john.doe@example.com",
      amount: 100,
      status: "COMPLETO_APROVADO",
      createdAt: "2021-01-01",
      updatedAt: "2021-01-01",
      proposalId: 1,
      step: 1,
    },
    {
      id: 2,
      fullname: "Jane Doe",
      email: "jane.doe@example.com",
      amount: 200,
      status: "CANCELADO_USUARIO",
      createdAt: "2021-01-01",
      updatedAt: "2021-01-01",
      proposalId: 2,
      step: 2,
    },
    {
      id: 3,
      fullname: "John Doe",
      email: "john.doe@example.com",
      amount: 10000,
      status: "FINALIZADO",
      createdAt: "2021-01-01",
      updatedAt: "2021-01-01",
      proposalId: 3,
      step: 3,
    },
  ];

  const startIndex = page * size;
  const endIndex = startIndex + size;
  const paginatedData = mockData.slice(startIndex, endIndex);

  return HttpResponse.json({
    message: "Consulta de todos os carrinhos abandonados realizada com sucesso",
    data: {
      content: paginatedData,
      currentPage: page,
      pageSize: size,
      totalItems: mockData.length,
      totalPages: Math.ceil(mockData.length / size),
    },
    success: true,
  });
});
