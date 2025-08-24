import { http, HttpResponse } from "msw";

import { HCredProposalModel } from "@/features/Auth/Model/HCredProposalModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const hcredProposalMock = http.post<never, never, ResponseModel<HCredProposalModel>>(
  `${import.meta.env.VITE_API_URL}/api/enviar/:id`,
  async () => {
    return HttpResponse.json({
      message: "Proposta gerada com sucesso!",
      data: {
        estatus: "sucesso",
        resultado: "1",
      },
    });
  },
);
