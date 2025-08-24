import { api } from "@/lib/axios";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export async function logoutAuth(): Promise<ResponseModel<boolean>> {
  const response = await api.post<ResponseModel<boolean>>("/auth/logout");
  return response.data;
}
