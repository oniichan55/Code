import { http, HttpResponse } from "msw";

import { HCredConsultProposalModel } from "@/features/Auth/Model/HCredConsultProposalModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const hcredConsultProposalMock = http.post<never, never, ResponseModel<HCredConsultProposalModel[]>>(
  `${import.meta.env.VITE_API_URL}/api/consulta/:id`,
  async () => {
    return HttpResponse.json({
      message: "Proposta consultada com sucesso!",
      data: [
        {
          estatus: "sucesso",
          dataProposta: "30/04/2025",
          idProposta: "1",
          amount: 1000,
          installment: 10,
          type: "user",
        },
      ],
    });
  },
);
