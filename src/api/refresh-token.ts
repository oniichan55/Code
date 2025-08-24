import { api } from "@/lib/axios";

export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}

export async function refreshToken() {
  const response = await api.post<RefreshTokenResponse>(`/auth/refresh`);
  return response.data;
}
