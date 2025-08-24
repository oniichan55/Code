import { http, HttpResponse } from "msw";

import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { VerifyRegistrationDataModel } from "@/Model/VerifyRegistrationModel";

export const verifyRegistrationMock = http.get<never, RequestModel, ResponseModel<VerifyRegistrationDataModel>>(
  `${import.meta.env.VITE_API_URL}/auth/verify-registration/:id`,
  async ({ params }) => {
    const { id } = params;
    return HttpResponse.json({
      data: {
        status: "init",
        step: "1",
        id: id,
      },
      message: "Registro verificado com sucesso!",
    });
  },
);
