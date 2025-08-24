import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { HCredModel } from "@/Model/HCred/HCredModel";

export interface SimulateHCredProps extends RequestModel {
  value: number;
}

export async function simulateHcred({
  value: valorSolicitado,
}: SimulateHCredProps): Promise<ResponseModel<HCredModel[]>> {
  const response = await api.post<ResponseModel<HCredModel[]>>("/api/simular", { valorSolicitado });
  return response.data;
}
