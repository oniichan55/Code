import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FaLock } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResetPasswordAuth } from "@/features/Steps/hook/useResetPasswordAuth";
import { useModalLoanStore } from "@/provider/ModalLoanProvider";

import { defaultValuesResetPasswordForm, ResetPasswordFormValues, resetPasswordSchema } from "./Validation";

export default function ResetPasswordModal() {
  const { isOpenResetPasswordModal, setIsOpenResetPasswordModal } = useModalLoanStore();
  const { mutateResetPasswordAuth, isLoadingResetPasswordAuth } = useResetPasswordAuth();

  // Configuração do useForm
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: defaultValuesResetPasswordForm,
  });

  // Função para lidar com a submissão do formulário
  const onSubmit = async (data: ResetPasswordFormValues) => {
    const payload = {
      senhaAntiga: data.oldPassword,
      novaSenha: data.newPassword,
      confirmarNovaSenha: data.confirmNewPassword,
    };

    if (!isLoadingResetPasswordAuth) {
      await mutateResetPasswordAuth(payload, {
        onSuccess() {
          setIsOpenResetPasswordModal(false);
        },
      });
    }
  };

  return (
    <Dialog open={isOpenResetPasswordModal} onOpenChange={setIsOpenResetPasswordModal}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Redefinir Senha</DialogTitle>
          <DialogDescription>Insira sua senha atual e a nova senha que deseja utilizar.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="oldPassword">Senha Antiga</Label>
            <Input id="oldPassword" type="password" placeholder="Digite sua senha atual" {...register("oldPassword")} />
            {errors.oldPassword && <p className="text-xs text-red-500">{errors.oldPassword.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="newPassword">Nova Senha</Label>
            <Input id="newPassword" type="password" placeholder="Digite sua nova senha" {...register("newPassword")} />
            {errors.newPassword && <p className="text-xs text-red-500">{errors.newPassword.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirmNewPassword">Confirmar Nova Senha</Label>
            <Input
              id="confirmNewPassword"
              type="password"
              placeholder="Confirme sua nova senha"
              {...register("confirmNewPassword")}
            />
            {errors.confirmNewPassword && <p className="text-xs text-red-500">{errors.confirmNewPassword.message}</p>}
          </div>
          <Button type="submit" disabled={isLoadingResetPasswordAuth}>
            {isLoadingResetPasswordAuth ? (
              <span className="animate-spin">..</span>
            ) : (
              <FaLock className="mr-2 h-4 w-4" />
            )}
            Redefinir Senha
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
