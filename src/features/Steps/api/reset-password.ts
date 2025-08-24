import { api } from "@/lib/axios";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export interface ResetPasswordData {
  newPassword: string;
  confirmNewPassword: string;
  token: string;
}

export async function resetPassword(data: ResetPasswordData): Promise<ResponseModel<string>> {
  const response = await api.post<ResponseModel<string>>("/users/reset-password", data);
  return response.data;
}
