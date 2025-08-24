import { http, HttpResponse } from "msw";

import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const logoutMock = http.post<never, never, ResponseModel<any>>("/auth/logout", async () => {
  return HttpResponse.json({
    message: "Logout realizado com sucesso!",
    data: null,
  });
});
