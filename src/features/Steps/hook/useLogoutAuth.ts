import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { logoutAuth } from "@/api/logout";
import { errorMessages } from "@/lib/utils";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export function useLogoutAuth() {
  const {
    mutateAsync: mutateLogout,
    isPending: isLoadingLogout,
    isError: isErrorLogout,
    status: statusLogout,
    data: dataLogout,
  } = useMutation<ResponseModel<boolean>>({
    mutationKey: ["logout-auth"],
    mutationFn: () => logoutAuth(),
    onSuccess(dataResponse: ResponseModel<boolean>) {
      // Em desenvolvimento, remove o token do localStorage
      // Em produção, o backend limpa os cookies automaticamente
      const isDevelopment = import.meta.env.MODE === "development" || import.meta.env.MODE === "test";

      if (isDevelopment) {
        localStorage.removeItem("authToken");
      }

      toast.success(dataResponse.message, {
        closeOnClick: true,
      });
    },
    onError(error: any) {
      console.log(error, errorMessages);
      if ("status" in error) {
        toast.error(error.response.data.errors.details, {
          closeOnClick: true,
        });
      } else {
        toast.error("Ocorreu um erro ao deslogar. Por favor, tente novamente.", {
          closeOnClick: true,
        });
      }
    },
    gcTime: 10000,
  });
  return {
    mutateLogout,
    isLoadingLogout,
    isErrorLogout,
    statusLogout,
    dataLogout,
  };
}
