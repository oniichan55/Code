import { HCredConsultProposalModel } from "@/features/Auth/Model/HCredConsultProposalModel";
import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export async function hcredConsultProposal({ id }: RequestModel) {
  const response = await api.post<ResponseModel<HCredConsultProposalModel[]>>(`/api/consulta/${id}`);
  return response.data;
}
