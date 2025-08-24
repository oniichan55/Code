import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { ProfileRequestData } from "@/features/Steps/ProfileInfoStep";
import { api } from "@/lib/axios";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export async function register(user: ProfileRequestData): Promise<ResponseModel<AuthRespondeDataModel>> {
  const response = await api.post<ResponseModel<AuthRespondeDataModel>>("/users", user);

  return response.data;
}
