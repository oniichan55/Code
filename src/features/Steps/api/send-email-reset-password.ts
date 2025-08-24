import { api } from "@/lib/axios";

export async function sendEmailResetPassword(email: string) {
  const response = await api.post("/users/forgot-password", { email });

  return response.data;
}
