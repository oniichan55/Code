import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { addCard, deleteCard } from "../api/card";

export const useMutateCard = () => {
  const queryClient = useQueryClient();

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["cards"] });
  };

  const addCardMutation = useMutation({
    mutationFn: addCard,
    onSuccess: (response: { message?: string }) => {
      onSuccess();
      toast.success(response.message || "Cartão adicionado com sucesso!");
    },
    onError: (error: any) => {
      console.error("Erro ao adicionar cartão:", error);

      // Extrair mensagem de erro mais específica
      let message = "Erro ao adicionar o cartão. Tente novamente.";

      if (error?.response?.data?.errors?.message) {
        message = error.response.data.errors.message;
      } else if (error?.response?.data?.errors?.details) {
        message = error.response.data.errors.details;
      } else if (error?.response?.data?.message) {
        message = error.response.data.message;
      } else if (error?.message) {
        message = error.message;
      }

      toast.error(message);
    },
  });

  const deleteCardMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: (response: { message?: string }) => {
      console.log("✅ Cartão deletado com sucesso:", response);
      onSuccess();
      toast.success(response.message || "Cartão excluído com sucesso!");
    },
    onError: (error: any) => {
      console.error("❌ Erro ao excluir cartão:", error);

      let message = "Erro ao excluir o cartão. Tente novamente.";

      if (error?.response?.data?.errors?.message) {
        message = error.response.data.errors.message;
      } else if (error?.response?.data?.message) {
        message = error.response.data.message;
      }

      toast.error(message);
    },
  });

  return {
    addCard: addCardMutation.mutate,
    deleteCard: deleteCardMutation.mutate,
    isPending: addCardMutation.isPending || deleteCardMutation.isPending,
    isSuccess: addCardMutation.isSuccess || deleteCardMutation.isSuccess,
    addCardError: addCardMutation.error,
    deleteCardError: deleteCardMutation.error,
  };
};
