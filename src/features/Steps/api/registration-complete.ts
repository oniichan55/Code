import { api } from "@/lib/axios";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";

export async function registrationComplete({ id }: RequestModel) {
  const response = await api.post(`/registration/complete/${id}`, {});
  return response.data;
}
