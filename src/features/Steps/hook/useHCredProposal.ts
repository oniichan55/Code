import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { hcredProposal, HCredProposalProps } from "@/features/Steps/api/hcred-proposal";
import { errorMessages } from "@/lib/utils";

export function useHCredProposal() {
  const {
    mutateAsync: mutateHCredProposal,
    isPending: isLoadingHCredProposal,
    isError: isErrorHCredProposal,
    status: statusHCredProposal,
    data: dataHCredProposal,
    reset: resetHCredProposal,
  } = useMutation({
    mutationKey: ["hcred-proposal"],
    mutationFn: (data: HCredProposalProps) => hcredProposal(data),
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
    gcTime: 10000,
  });
  return {
    mutateHCredProposal,
    dataHCredProposal,
    isLoadingHCredProposal,
    isErrorHCredProposal,
    statusHCredProposal,
    resetHCredProposal,
  };
}
