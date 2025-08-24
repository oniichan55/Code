import { http, HttpResponse } from "msw";

export const sendEmailResetPasswordMock = http.post<never, { email: string }, { message: string }>(
  `${import.meta.env.VITE_API_URL}/users/forgot-password`,
  async ({ request }) => {
    const { email } = await request.json();
    if (email === "alerrando2@gmail.com") {
      return HttpResponse.json({ message: "Email de redefinição de senha enviado com sucesso!" });
    }
    return HttpResponse.json({ message: "Email não encontrado!" }, { status: 404 });
  },
);
