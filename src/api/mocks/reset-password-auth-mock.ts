import { http, HttpResponse } from "msw";

import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

import { ResetPassswordAuthProps } from "../../features/Steps/api/reset-password-auth";

export const resetPasswordAuthMock = http.put<never, ResetPassswordAuthProps, ResponseModel<string>>(
  `${import.meta.env.VITE_API_URL}/users/password/:id`,
  ({ params }) => {
    const { id } = params;
    if (id === "1") {
      return HttpResponse.json({
        data: "123456",
        message: "Senha redefinida com sucesso!",
      });
    }

    return new HttpResponse(null, {
      status: 400,
      statusText: "Error ao redefinir senha",
    });
  },
);
