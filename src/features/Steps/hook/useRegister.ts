import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { register } from "@/features/Steps/api/register";
import { ProfileRequestData } from "@/features/Steps/ProfileInfoStep";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";

export function useRegister() {
  const { setUser, setIsAuthenticated } = useAuth();

  const {
    mutateAsync: mutateRegister,
    isPending: isLoadingRegister,
    isError: isErrorRegister,
    status: statusRegister,
  } = useMutation({
    mutationKey: ["register-user"],
    mutationFn: (userData: ProfileRequestData) => register(userData),
    onSuccess(dataResponse: ResponseModel<AuthRespondeDataModel>) {
      const { fullname, id, username, role, accessToken } = dataResponse.data;

      // Em desenvolvimento, salva o token no localStorage para os mocks
      // Em produção, o backend já configura os cookies HTTP-only automaticamente
      const isDevelopment = import.meta.env.MODE === "development" || import.meta.env.MODE === "test";

      if (isDevelopment && accessToken) {
        localStorage.setItem("authToken", accessToken);
      }

      setUser({ fullname, id, username, role });
      setIsAuthenticated(true);
      toast.success(dataResponse.data.message, {
        closeOnClick: true,
      });
    },
    onError(errorResponse: AxiosError<ResponseModel<AuthRespondeDataModel>>) {
      toast.error(errorResponse?.response?.data?.message || "Erro ao fazer cadastro", {
        closeOnClick: true,
      });
    },
  });

  return { mutateRegister, isLoadingRegister, isErrorRegister, statusRegister };
}
