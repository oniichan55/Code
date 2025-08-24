import { http, HttpResponse } from "msw";

import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

interface LoginMock {
  username: string;
  password: string;
}

export const loginMock = http.post<never, LoginMock, ResponseModel<AuthRespondeDataModel>>(
  "*/auth/login", // Usar wildcard para interceptar qualquer domínio
  async ({ request }) => {
    const { username, password } = await request.json();

    // Múltiplas credenciais para teste
    const validCredentials = [
      { email: "alerrando2@gmail.com", pass: "12345678", name: "Alerrando", role: "ROLE_ADMIN" as const },
      { email: "webmaster@secbank.com.br", pass: "admin123", name: "Admin User", role: "ROLE_ADMIN" as const },
      { email: "user@test.com", pass: "123456", name: "Test User", role: "ROLE_USER" as const },
    ];

    const validUser = validCredentials.find((cred) => cred.email === username && cred.pass === password);

    if (validUser) {
      // Gerar um token JWT simulado para teste
      const mockToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(
        JSON.stringify({
          sub: validUser.email,
          role: validUser.role,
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
          fullname: validUser.name,
          username: validUser.email,
          role: validUser.role,
          accessToken: mockToken,
        },
      });
    }

    return new HttpResponse(null, {
      status: 401,
      statusText: "Unauthorized",
    });
  },
);
