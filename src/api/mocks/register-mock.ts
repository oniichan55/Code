import { http, HttpResponse } from "msw";

import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { ProfileRequestData } from "@/features/Steps/ProfileInfoStep";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const registerMock = http.post<never, ProfileRequestData, ResponseModel<AuthRespondeDataModel>>(
  `${import.meta.env.VITE_API_URL}/users`,
  async () => {
    // Gerar um token JWT simulado para teste
    const mockToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(
      JSON.stringify({
        sub: "alerrando2@gmail.com",
        role: "ROLE_ADMIN",
        exp: Math.floor(Date.now() / 1000) + 3600, // 1 hora
        iat: Math.floor(Date.now() / 1000),
      }),
    )}.mock-signature`;

    return HttpResponse.json({
      message: "Login bem-sucedido!",
      data: {
        expiresIn: 3600,
        message: "Login bem-sucedido!",
        id: 1,
        fullname: "Alerrando",
        username: "alerrando2@gmail.com",
        role: "ROLE_ADMIN",
        accessToken: mockToken,
      },
    });
  },
);
