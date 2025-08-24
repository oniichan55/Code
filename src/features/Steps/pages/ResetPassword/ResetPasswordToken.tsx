import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaLock } from "react-icons/fa";
import { MdKey } from "react-icons/md";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import InputForm from "@/components/InputForm/InputForm";
import { Loading } from "@/components/Loading/Loading";
import { ResetPasswordData } from "@/features/Steps/api/reset-password";
import { useResetPassword } from "@/features/Steps/hook/useResetPassword";

import {
  defaultValuesFormDataResetPasswordConfirm,
  FormDataResetPasswordConfirm,
  schemaValidationResetPasswordConfirm,
} from "../../Validations/ValidationResetPasswordToken";

type ResetPasswordTokenProps = {
  token: string;
};

export default function ResetPasswordToken({ token }: ResetPasswordTokenProps) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormDataResetPasswordConfirm>({
    resolver: zodResolver(schemaValidationResetPasswordConfirm),
    defaultValues: defaultValuesFormDataResetPasswordConfirm,
  });

  const navigate = useNavigate();
  const { mutateResetPassword, isLoadingResetPassword } = useResetPassword();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const submit = async (data: FormDataResetPasswordConfirm) => {
    if (data.password !== data.confirmPassword) {
      toast.error("As senhas não coincidem", {
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
      });
      return;
    }

    const dataResetPassword: ResetPasswordData = {
      newPassword: data.password,
      confirmNewPassword: data.confirmPassword,
      token,
    };

    await mutateResetPassword(dataResetPassword, {
      onSuccess: () => navigate("/"),
    });
  };

  return (
    <div className="h-[calc(100vh_-_64px)] md:h-screen bg-gray-100 overflow-y-auto">
      <div className="flex items-center justify-center md:justify-start h-full">
        <div className="hidden md:flex items-center justify-center md:w-[calc(50%_-_2rem)] md:fixed md:h-[90%] md:rounded-lg bg-white ml-8 shadow-md">
          <img
            src="/undraw_forgot-password_odai.svg"
            alt="Redefinição de senha"
            className="w-[90%] h-[90%] opacity-90"
            loading="lazy"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-12 md:gap-16 items-center justify-center p-6 md:px-12 md:py-12 ml-auto">
          <div className="w-full flex items-center justify-center flex-col gap-3 text-center">
            <MdKey size={100} className="text-gray-600 rotate-[90deg]" />
            <h2 className="text-3xl md:text-4xl font-bold text-black mt-2 mb-1">Redefina sua senha</h2>
            <span className="text-gray-600 text-sm md:text-base">Crie uma nova senha para sua conta abaixo</span>
          </div>

          <div className="w-full flex flex-col gap-4 items-center justify-center">
            <form onSubmit={handleSubmit(submit)} className="space-y-6 w-full max-w-md md:max-w-lg">
              <div className="relative">
                <InputForm
                  icon={<FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />}
                  errors={errors}
                  control={control}
                  name="password"
                  placeholder="Senha"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  className="h-7 w-7 flex items-center justify-center md:h-auto md:w-auto absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Mostrar senha"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>

              <div className="relative">
                <InputForm
                  icon={<FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />}
                  errors={errors}
                  control={control}
                  name="confirmPassword"
                  placeholder="Confirmar senha"
                  type={showConfirmPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  className="h-7 w-7 flex items-center justify-center md:h-auto md:w-auto absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label="Mostrar senha"
                >
                  {showConfirmPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center cursor-pointer gap-2 py-3 px-4 rounded-lg font-semibold text-primary-foreground hover:opacity-90 bg-button-primary hover:bg-button-primary/90 transition-colors shadow-lg"
              >
                Redefinir senha
              </button>
            </form>
          </div>
        </div>
      </div>

      {isLoadingResetPassword && <Loading />}
    </div>
  );
}
