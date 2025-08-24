import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { updateLogin } from "@/features/Steps/api/updateLogin";

export function useUpdateLogin() {
  const {
    mutateAsync: mutateUpdate,
    isPending: isLoadingUpdate,
    isError: isErrorUpdate,
    status: statusUpdate,
    data,
  } = useMutation({
    mutationKey: ["update-user"],
    mutationFn: async ({ userData, name }: { userData: any; name?: string }) => {
      return updateLogin({ userData, name });
    },
    onSuccess() {
      toast.success("Dados atualizados com sucesso!", {
        closeOnClick: true,
        autoClose: 1000,
      });
    },
    onError(error: any) {
      console.log(error);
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

  return { mutateUpdate, isLoadingUpdate, isErrorUpdate, statusUpdate, data };
}
