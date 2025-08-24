import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";

export interface GetRegistrationStepProps extends RequestModel {
  name: string;
}

export async function getRegistrationStep({ id, name }: GetRegistrationStepProps) {
  const response = await api.get(`/registration/${name}/${id}`);
  return response.data;
}
