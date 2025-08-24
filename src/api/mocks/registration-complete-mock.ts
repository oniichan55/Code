import { http, HttpResponse } from "msw";

import { AuthModelData } from "@/features/Auth/Model/AuthResponseModel";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const registrationCompleteMock = http.post<never, RequestModel, ResponseModel<AuthModelData>>(
  `${import.meta.env.VITE_API_URL}/users/registration/complete/:id`,
  async () => {
    return HttpResponse.json({
      message: "Registro completo com sucesso!",
      data: {
        id: 1,
        fullname: "Alerrando",
        username: "alerrando2@gmail.com",
        photos: true,
        role: "ROLE_ADMIN",
      },
    });
  },
);
