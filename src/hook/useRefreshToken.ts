import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { refreshToken } from "@/api/refresh-token";
import { AuthRespondeDataModel } from "@/features/Auth/Model/AuthResponseModel";

import { ResponseModel } from "../Model/DefaultApi/ResponseModel";

export function useRefreshToken() {
  const {
    mutateAsync: mutateRefreshToken,
    isPending: isLoadingRefreshToken,
    data: dataRefreshToken,
  } = useMutation({
    mutationKey: ["refresh-token"],
    mutationFn: () => refreshToken(),
    onError(errorResponse: ResponseModel<AuthRespondeDataModel>) {
      toast.error(errorResponse.data.message);
    },
  });

  return { mutateRefreshToken, isLoadingRefreshToken, dataRefreshToken };
}
