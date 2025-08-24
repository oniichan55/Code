import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useMutateCard } from "../../hook/useMutateCard";
import { Card } from "../../Model/CardModel";

interface DeleteCardDialogProps {
  card: Card | null;
  onClose: () => void;
}

export function DeleteCardDialog({ card, onClose }: DeleteCardDialogProps) {
  // Agora usamos deleteCard do hook
  const { deleteCard, isPending } = useMutateCard();

  const handleDelete = () => {
    if (!card) return;

    deleteCard({ cardId: card.id });
  };

  if (!card) {
    return null;
  }

  return (
    <AlertDialog open={!!card} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
          <AlertDialogDescription>
            Tem certeza que deseja excluir o cartão terminado em {card.last4}? Esta ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose} disabled={isPending}>
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={isPending}>
            {isPending ? "Excluindo..." : "Excluir"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
