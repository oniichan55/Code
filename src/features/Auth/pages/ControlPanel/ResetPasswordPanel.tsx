import { zodResolver } from "@hookform/resolvers/zod";
import { BrushIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { FaLock } from "react-icons/fa";

import {
  defaultValuesResetPasswordForm,
  ResetPasswordFormValues,
  resetPasswordSchema,
} from "@/components/ResetPasswordModal/Validation";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResetPasswordAuth } from "@/features/Steps/hook/useResetPasswordAuth";
import { useAuth } from "@/provider/AuthProvider";

export default function ResetPasswordPanel() {
  const { mutateResetPasswordAuth, isLoadingResetPasswordAuth } = useResetPasswordAuth();
  const { user } = useAuth();

  // Configuração do useForm
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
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
          reset(defaultValuesResetPasswordForm);
        },
      });
    }
  };

  return (
    <>
      <CardHeader className="flex flex-col gap-1 px-0">
        <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">Redefinir Senha</CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Redefina a senha do usuário
        </CardDescription>
      </CardHeader>

      <CardContent className="w-full border border-border rounded-lg flex flex-col gap-4 px-4 md:px-6 py-4 bg-card">
        <div className="flex items-center gap-2">
          <p className="text-sm md:text-base text-foreground">
            Redefina a senha do usuário para o email: {user?.username}
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="oldPassword" className="text-foreground">
              Senha Antiga
            </Label>
            <Input
              id="oldPassword"
              type="password"
              placeholder="Digite sua senha atual"
              className="!bg-input border-border"
              {...register("oldPassword")}
            />
            {errors.oldPassword && <p className="text-xs text-destructive">{errors.oldPassword.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="newPassword" className="text-foreground">
              Nova Senha
            </Label>
            <Input
              id="newPassword"
              type="password"
              placeholder="Digite sua nova senha"
              className="!bg-input border-border"
              {...register("newPassword")}
            />
            {errors.newPassword && <p className="text-xs text-destructive">{errors.newPassword.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirmNewPassword" className="text-foreground">
              Confirmar Nova Senha
            </Label>
            <Input
              id="confirmNewPassword"
              type="password"
              placeholder="Confirme sua nova senha"
              className="!bg-input border-border"
              {...register("confirmNewPassword")}
            />
            {errors.confirmNewPassword && (
              <p className="text-xs text-destructive">{errors.confirmNewPassword.message}</p>
            )}
          </div>
          <div className="flex items-center justify-between">
            <Button type="button" variant="outline" onClick={() => reset(defaultValuesResetPasswordForm)}>
              <BrushIcon className="mr-2 h-4 w-4" />
              Limpar
            </Button>

            <Button type="submit" disabled={isLoadingResetPasswordAuth} className="!bg-button-primary">
              {isLoadingResetPasswordAuth ? (
                <span className="animate-spin">..</span>
              ) : (
                <FaLock className="mr-2 h-4 w-4" />
              )}
              Redefinir Senha
            </Button>
          </div>
        </form>
      </CardContent>
    </>
  );
}
