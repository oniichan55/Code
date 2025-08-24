import { HCredProposalModel } from "@/features/Auth/Model/HCredProposalModel";
import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export type HCredProposalProps = {
  photos?: boolean;
} & RequestModel;

export async function hcredProposal({ id, photos }: HCredProposalProps): Promise<ResponseModel<HCredProposalModel>> {
  const response = await api.post<ResponseModel<HCredProposalModel>>(`/api/enviar/${id}`, { photos });
  return response.data;
}
