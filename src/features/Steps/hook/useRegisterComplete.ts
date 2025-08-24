import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";
import { registrationComplete } from "@/features/Steps/api/registration-complete";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export function useRegisterComplete() {
  const {
    mutateAsync: mutateRegisterComplete,
    isPending: isLoadingRegisterComplete,
    isError: isErrorRegisterComplete,
    status: statusRegisterComplete,
    data: dataRegisterComplete,
  } = useMutation({
    mutationKey: ["register-complete"],
    mutationFn: (data: { id: number }) => registrationComplete(data),
    onError(errorResponse: AxiosError<ResponseModel<AuthRespondeDataModel>>) {
      console.log(errorResponse);
    },
  });

  return {
    mutateRegisterComplete,
    isLoadingRegisterComplete,
    isErrorRegisterComplete,
    statusRegisterComplete,
    dataRegisterComplete,
  };
}
