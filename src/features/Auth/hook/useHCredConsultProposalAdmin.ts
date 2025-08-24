import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { hcredConsultProposalAdmin } from "@/features/Auth/api/hcred-consult-proposal-admin";
import { HCredConsultProposalAdminModel } from "@/features/Auth/Model/HCredConsultProposalModel";
import { errorMessages } from "@/lib/utils";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export function useHCredConsultProposalAdmin() {
  const {
    mutateAsync: mutateHCredConsultProposalAdmin,
    isPending: isLoadingHCredConsultProposalAdmin,
    isError: isErrorHCredConsultProposalAdmin,
    status: statusHCredConsultProposalAdmin,
    data: dataHCredConsultProposalAdmin,
    reset: resetHCredConsultProposalAdmin,
  } = useMutation<ResponseModel<HCredConsultProposalAdminModel[]>>({
    mutationKey: ["hcred-consult-proposal-admin"],
    mutationFn: () => hcredConsultProposalAdmin(),
    onError(error: any) {
      console.log(error, errorMessages);
      if ("status" in error) {
        toast.error(error.response.data.errors.details, {
          closeOnClick: true,
        });
      } else {
        toast.error("Ocorreu um erro durante o registro. Por favor, tente novamente.", {
          closeOnClick: true,
        });
      }
    },
  });
  return {
    mutateHCredConsultProposalAdmin,
    dataHCredConsultProposalAdmin,
    isLoadingHCredConsultProposalAdmin,
    isErrorHCredConsultProposalAdmin,
    statusHCredConsultProposalAdmin,
    resetHCredConsultProposalAdmin,
  };
}
