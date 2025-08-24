import { useEffect } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { useMutateCard } from "../../hook/useMutateCard";
import { CardFormValues } from "../../Model/CardModel";
import { CardForm } from "./CardForm";

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddCardModal({ isOpen, onClose }: AddCardModalProps) {
  // Agora pegamos o addCard corretamente do hook
  const { addCard, isPending, addCardError, isSuccess } = useMutateCard();

  const handleSubmit = (data: CardFormValues) => {
    addCard(data);
  };

  // Fechar o modal quando o cartão for adicionado com sucesso
  useEffect(() => {
    if (isSuccess && isOpen) {
      // Se foi bem sucedida e o modal está aberto
      const timer = setTimeout(() => {
        onClose();
      }, 1000); // Aguarda 1 segundo para dar tempo de ver o toast

      return () => clearTimeout(timer);
    }
  }, [isSuccess, isOpen, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adicionar Novo Cartão</DialogTitle>
          <DialogDescription>Insira os dados do seu cartão de crédito. As informações são seguras.</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <CardForm onSubmit={handleSubmit} isLoading={isPending} error={addCardError} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
