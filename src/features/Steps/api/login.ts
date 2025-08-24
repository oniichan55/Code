import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { FormDataLogin } from "@/features/Steps/Validations/ValidationLogin";
import { api } from "@/lib/axios";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export async function login({
  email: username,
  password,
}: FormDataLogin): Promise<ResponseModel<AuthRespondeDataModel>> {
  const response = await api.post<ResponseModel<AuthRespondeDataModel>>("/auth/login", {
    username,
    password,
  });
  return response.data;
}
