import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { hcredConsultProposal } from "@/features/Auth/api/hcred-consult-proposal";
import { HCredConsultProposalModel } from "@/features/Auth/Model/HCredConsultProposalModel";
import { errorMessages } from "@/lib/utils";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";
export function useHCredConsultProposal() {
  const { user } = useAuth();

  const {
    mutateAsync: mutateHCredConsultProposal,
    isPending: isLoadingHCredConsultProposal,
    isError: isErrorHCredConsultProposal,
    status: statusHCredConsultProposal,
    data: dataHCredConsultProposal,
    reset: resetHCredConsultProposal,
  } = useMutation<ResponseModel<HCredConsultProposalModel[]>>({
    mutationKey: ["consult-proposal-hcred"],
    mutationFn: () => hcredConsultProposal({ id: user?.id }),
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
    mutateHCredConsultProposal,
    dataHCredConsultProposal,
    isLoadingHCredConsultProposal,
    isErrorHCredConsultProposal,
    statusHCredConsultProposal,
    resetHCredConsultProposal,
  };
}
