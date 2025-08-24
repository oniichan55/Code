import { HCredConsultProposalAdminModel } from "@/features/Auth/Model/HCredConsultProposalModel";
import { api } from "@/lib/axios";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export async function hcredConsultProposalAdmin(): Promise<ResponseModel<HCredConsultProposalAdminModel[]>> {
  const response = await api.get<ResponseModel<HCredConsultProposalAdminModel[]>>("/api/admin/propostas");
  return response.data;
}
