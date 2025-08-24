import { api } from "@/lib/axios";
import { RegistrationBankModel } from "@/Model/RegistrationBankModel";

interface UpdateLogin {
  userData: Partial<RegistrationBankModel>;
  name?: string;
}

export async function updateLogin({ userData, name }: UpdateLogin) {
  const response = await api.put(
    name ? `registration/${name}/${userData.id}` : `registration/${userData.id}`,
    userData,
  );
  return response.data;
}
