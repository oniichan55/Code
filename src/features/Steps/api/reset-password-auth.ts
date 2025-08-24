import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export interface ResetPasswordAuthModel {
  senhaAntiga: string;
  novaSenha: string;
  confirmarNovaSenha: string;
}

export type ResetPassswordAuthProps = {
  data: ResetPasswordAuthModel;
} & RequestModel;

export async function resetPasswordAuth({ data, id }: ResetPassswordAuthProps): Promise<ResponseModel<string>> {
  const response = await api.put<ResponseModel<string>>(`/users/password/${id}`, data);
  return response.data;
}
