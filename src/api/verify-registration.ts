import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { VerifyRegistrationDataModel } from "@/Model/VerifyRegistrationModel";

export async function verifyRegistration({ id }: RequestModel): Promise<ResponseModel<VerifyRegistrationDataModel>> {
  const response = await api.get<ResponseModel<VerifyRegistrationDataModel>>(`auth/verify-registration/${id}`);
  return response.data;
}
