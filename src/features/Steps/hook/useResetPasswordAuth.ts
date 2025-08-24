import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

import { resetPasswordAuth, ResetPasswordAuthModel } from "@/features/Steps/api/reset-password-auth";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";

import { AuthRespondeDataModel } from "../../Auth/Model/AuthResponseModel";

export function useResetPasswordAuth() {
  const { user } = useAuth();

  const {
    mutateAsync: mutateResetPasswordAuth,
    isPending: isLoadingResetPasswordAuth,
    status: statusResetPasswordAuth,
  } = useMutation({
    mutationKey: ["reset-password-auth"],
    mutationFn: (data: ResetPasswordAuthModel) => resetPasswordAuth({ data, id: user?.id }),
    onSuccess() {
      toast.success("Senha redefinida com sucesso!", {
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError(errorResponse: AxiosError<ResponseModel<AuthRespondeDataModel>>) {
      toast.error(errorResponse.response?.data.message, {
        closeOnClick: true,
      });
    },
  });

  return { mutateResetPasswordAuth, isLoadingResetPasswordAuth, statusResetPasswordAuth };
}
