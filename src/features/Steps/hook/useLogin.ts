import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { login } from "@/features/Steps/api/login";
import { FormDataLogin } from "@/features/Steps/Validations/ValidationLogin";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";

import { AuthRespondeDataModel } from "../../Auth/Model/AuthResponseModel";

export function useLogin() {
  const { setUser, setIsAuthenticated } = useAuth();
  const navigate = useNavigate();

  const { mutateAsync: mutateLogin, isPending: isLoadingLogin } = useMutation({
    mutationKey: ["login-user"],
    mutationFn: (data: FormDataLogin) => login(data),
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
      navigate("/auth/dashboard");
      toast.success("Login bem-sucedido! Seja bem-vindo.", {
        closeOnClick: true,
      });
    },
    onError(errorResponse: AxiosError<ResponseModel<AuthRespondeDataModel>>) {
      toast.error(errorResponse?.response?.data?.message || "Erro ao fazer login", {
        closeOnClick: true,
      });
    },
  });

  return { mutateLogin, isLoadingLogin };
}
