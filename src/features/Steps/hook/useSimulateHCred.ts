import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { simulateHcred } from "@/features/Steps/api/simulate-hcred";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { HCredModel } from "@/Model/HCred/HCredModel";
import { queryClient } from "@/provider/TansTackProvider";

export function useSimulateHCred(id?: number) {
  const {
    mutateAsync: mutateSimulateHCred,
    isPending: isLoadingSimulateHCred,
    isError: isErrorSimulateHCred,
    status: statusSimulateHCred,
    data: dataSimulateHCred,
    reset: resetSimulateHCred,
  } = useMutation({
    mutationKey: ["simulate-hcred"],
    mutationFn: async (value: number) => {
      return await simulateHcred({ value });
    },
    onSuccess(dataResponse) {
      if (id) {
        queryClient.setQueryData(["simulate-hcred", id], (data: ResponseModel<HCredModel[]>) => {
          return data || dataResponse;
        });
      }
    },
    onError(errorResponse) {
      toast.error(errorResponse.message, {
        closeOnClick: true,
      });
    },
    gcTime: 10000,
  });
  return {
    mutateSimulateHCred,
    dataSimulateHCred,
    isLoadingSimulateHCred,
    isErrorSimulateHCred,
    statusSimulateHCred,
    resetSimulateHCred,
  };
}
