import { http, HttpResponse } from "msw";

import { AuthModelData } from "@/features/Auth/Model/AuthResponseModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const updateLoginMockWithName = http.put<never, never, ResponseModel<AuthModelData>>(
  `${import.meta.env.VITE_API_URL}/registration/:name/:id`,
  async () => {
    return HttpResponse.json({
      message: "Registro atualizado com sucesso!",
      data: {
        id: 1,
        fullname: "Alerrando",
        username: "alerrando2@gmail.com",
        role: "ROLE_ADMIN",
      },
    });
  },
);

export const updateLoginMock = http.put<never, never, ResponseModel<any>>(
  `${import.meta.env.VITE_API_URL}/registration/:id`,
  async () => {
    return HttpResponse.json({
      message: "Registro atualizado com sucesso!",
      data: {
        id: 1,
        fullname: "Alerrando",
        username: "alerrando2@gmail.com",
        role: "ROLE_ADMIN",
      },
    });
  },
);
