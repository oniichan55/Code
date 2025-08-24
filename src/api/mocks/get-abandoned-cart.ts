import { http, HttpResponse } from "msw";

import { AbandonedCartModel } from "@/features/Auth/Model/AbandonedCartModel";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const getAbandonedCartMock = http.get<never, RequestModel, ResponseModel<AbandonedCartModel[]>>(
  `${import.meta.env.VITE_API_URL}/registration/abandoned/:id`,
  ({ params }) => {
    const { id } = params;

    if (id === "1") {
      return HttpResponse.json({
        message: "Carrinho abandonado encontrado",
        data: [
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
            amount: 300,
            status: "FINALIZADO",
            createdAt: "2021-01-01",
            updatedAt: "2021-01-01",
            proposalId: 3,
            step: 3,
          },
        ],
      });
    }

    return new HttpResponse(null, {
      status: 404,
      statusText: "Not Found",
    });
  },
);
