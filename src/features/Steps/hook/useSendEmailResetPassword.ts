import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

import { sendEmailResetPassword } from "@/features/Steps/api/send-email-reset-password";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

import { AuthRespondeDataModel } from "../../Auth/Model/AuthResponseModel";

export function useSendEmailResetPassword() {
  const {
    mutateAsync: mutateSendEmailResetPassword,
    isPending: isLoadingSendEmailResetPassword,
    status: statusSendEmailResetPassword,
  } = useMutation({
    mutationKey: ["send-email-reset-password"],
    mutationFn: (email: string) => sendEmailResetPassword(email),
    onSuccess() {
      toast.success("Email de redefinição de senha enviado com sucesso!", {
        closeOnClick: true,
      });
    },
    onError(errorResponse: AxiosError<ResponseModel<AuthRespondeDataModel>>) {
      toast.error(errorResponse.response?.data.message, {
        closeOnClick: true,
      });
    },
  });

  return { mutateSendEmailResetPassword, isLoadingSendEmailResetPassword, statusSendEmailResetPassword };
}
