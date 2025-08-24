import { http, HttpResponse } from "msw";

import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

import { ResetPasswordData } from "../../features/Steps/api/reset-password";

export const resetPasswordMock = http.post<never, ResetPasswordData, ResponseModel<string>>(
  `${import.meta.env.VITE_API_URL}/users/reset-password`,
  async ({ request }) => {
    const { newPassword, confirmNewPassword } = await request.json();

    if (newPassword !== confirmNewPassword) {
      return new HttpResponse(null, {
        status: 400,
        statusText: "Bad Request",
      });
    }

    return HttpResponse.json({ message: "Password reset successfully", data: "Password reset successfully" });
  },
);
