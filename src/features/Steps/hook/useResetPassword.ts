import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

import { resetPassword, ResetPasswordData } from "@/features/Steps/api/reset-password";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

import { AuthRespondeDataModel } from "../../Auth/Model/AuthResponseModel";

export function useResetPassword() {
  const {
    mutateAsync: mutateResetPassword,
    isPending: isLoadingResetPassword,
    status: statusResetPassword,
  } = useMutation({
    mutationKey: ["reset-password"],
    mutationFn: (data: ResetPasswordData) => resetPassword(data),
    onSuccess() {
      toast.success("Senha redefinida com sucesso!", {
        closeOnClick: true,
      });
    },
    onError(errorResponse: AxiosError<ResponseModel<AuthRespondeDataModel>>) {
      toast.error(errorResponse.response?.data.message, {
        closeOnClick: true,
      });
    },
  });

  return { mutateResetPassword, isLoadingResetPassword, statusResetPassword };
}
