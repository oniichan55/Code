import { AddressViaCepModel } from "@/features/Steps/Model/AddressModel";
import { api } from "@/lib/axios";

export async function getCEP({ zipCode }: { zipCode: string }) {
  console.log(zipCode);
  const response = await api.get<AddressViaCepModel>(`https://viacep.com.br/ws/${zipCode}/json/`, {
    withCredentials: false,
  });

  return response.data;
}
