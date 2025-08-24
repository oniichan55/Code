import { http, HttpResponse } from "msw";

import { UserModel } from "@/features/Auth/Model/UserModel";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

export const getAllListUsers = http.get<
  never,
  RequestModel,
  ResponseModelPagination<ResponseModelPaginationData<UserModel>>
>("*/users", ({ request }) => {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "0");
  const size = parseInt(url.searchParams.get("size") || "10");

  const mockUsers = [
    {
      id: 1,
      fullname: "John Doe",
      cpf: "12345678901",
      rg: "1234567890",
      email: "john.doe@example.com",
      phone: "11999999999",
      status: true,
      createdAt: "2024-01-01",
      updatedAt: "2024-01-01",
      dateBirth: "1990-01-01",
    },
    {
      id: 2,
      fullname: "Jane Smith",
      cpf: "98765432100",
      rg: "0987654321",
      email: "jane.smith@example.com",
      phone: "11888888888",
      status: true,
      createdAt: "2024-01-02",
      updatedAt: "2024-01-02",
      dateBirth: "1985-05-15",
    },
    {
      id: 3,
      fullname: "Admin User",
      cpf: "11111111111",
      rg: "1111111111",
      email: "webmaster@secbank.com.br",
      phone: "11777777777",
      status: true,
      createdAt: "2024-01-03",
      updatedAt: "2024-01-03",
      dateBirth: "1980-12-25",
    },
  ];

  const startIndex = page * size;
  const endIndex = startIndex + size;
  const paginatedUsers = mockUsers.slice(startIndex, endIndex);

  return HttpResponse.json({
    message: "Users fetched successfully",
    data: {
      content: paginatedUsers,
      currentPage: page,
      pageSize: size,
      totalItems: mockUsers.length,
      totalPages: Math.ceil(mockUsers.length / size),
    },
    success: true,
  });
});
