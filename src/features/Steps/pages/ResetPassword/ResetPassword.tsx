import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { MdHome, MdKey, MdOutlineEmail } from "react-icons/md";
import { RiResetLeftFill } from "react-icons/ri";
import { Link } from "react-router";

import InputForm from "@/components/InputForm/InputForm";
import { useSendEmailResetPassword } from "@/features/Steps/hook/useSendEmailResetPassword";
import { useSearchParamsHook } from "@/hook/useSearchParamsHook";

import {
  defaultValuesFormDataResetPassword,
  FormDataResetPassword,
  schemaValidationResetPassword,
} from "../../Validations/ValidationResetPassword";
import ResetPasswordToken from "./ResetPasswordToken";

export default function ResetPassword() {
  const {
    handleSubmit,
    control,
    formState: { errors },
    getValues,
  } = useForm<FormDataResetPassword>({
    resolver: zodResolver(schemaValidationResetPassword),
    defaultValues: defaultValuesFormDataResetPassword,
  });

  const { searchParams } = useSearchParamsHook();
  const { mutateSendEmailResetPassword, isLoadingSendEmailResetPassword, statusSendEmailResetPassword } =
    useSendEmailResetPassword();

  const submit = async (data: FormDataResetPassword) => {
    if (statusSendEmailResetPassword !== "pending") {
      await mutateSendEmailResetPassword(data.email);
    }
  };

  if (searchParams.get("token")) {
    return <ResetPasswordToken token={searchParams.get("token") as string} />;
  }

  return (
    <div className="h-[calc(100vh_-_64px)] md:h-screen bg-gray-100 overflow-y-auto">
      <div className="flex items-center justify-center md:justify-start h-full">
        <div className="hidden md:flex items-center justify-center md:w-[calc(50%_-_2rem)] md:fixed md:h-[90%] md:rounded-lg bg-white ml-8 shadow-md">
          <img
            src="/undraw_forgot-password_odai.svg"
            alt="Password Reset"
            className="w-[90%] h-[90%] opacity-90"
            loading="lazy"
          />
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-12 md:gap-16 items-center justify-center p-6 md:px-12 md:py-12 ml-auto">
          <div className="w-full flex items-center justify-center flex-col gap-3 text-center">
            {statusSendEmailResetPassword === "success" ? (
              <MailCheck size={100} className="text-gray-600" />
            ) : (
              <MdKey size={100} className="text-black rotate-[140deg]" />
            )}
            <h2 className="text-3xl md:text-4xl font-bold text-black mt-2 mb-1">
              {statusSendEmailResetPassword === "success" ? "Email enviado!" : "Esqueceu sua senha?"}
            </h2>
            <span className="text-gray-600 text-sm md:text-base">
              {statusSendEmailResetPassword === "success"
                ? "Por favor, cheque seu e-mail e siga as instruções para redefinir sua senha."
                : "Não se preocupe! Insira seu endereço de e-mail abaixo e enviaremos um link para redefinir sua senha."}
            </span>
          </div>

          {statusSendEmailResetPassword === "success" ? (
            <div className="w-full flex flex-col gap-4 items-center justify-center">
              <Link to="/">
                <button
                  type="button"
                  className="w-full flex items-center justify-center cursor-pointer gap-2 py-3 px-4 rounded-lg font-semibold text-primary-foreground hover:opacity-90 bg-button-primary hover:bg-button-primary/90 transition-colors shadow-lg"
                >
                  Voltar para a página de login
                </button>
              </Link>

              <div className="flex flex-col items-center gap-3">
                <p className="text-gray-600 text-sm md:text-base">Não recebeu o e-mail?</p>
                <div
                  className="flex items-center gap-2 cursor-pointer text-blue-600 hover:text-blue-700 transition-colors"
                  onClick={() => mutateSendEmailResetPassword(getValues("email"))}
                >
                  <RiResetLeftFill size={20} />
                  <p className="text-sm md:text-base">Reenviar e-mail.</p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(submit)} className="space-y-6 w-full max-w-md md:max-w-lg">
              <div className="space-y-4">
                <InputForm
                  icon={<MdOutlineEmail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 h-5 w-5" />}
                  errors={errors}
                  control={control}
                  name="email"
                  type="email"
                  placeholder="E-mail"
                  aria-label="Endereço de e-mail para redefinição de senha"
                  className="h-11 md:text-base"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center cursor-pointer gap-2 py-3 px-4 rounded-lg font-semibold text-primary-foreground hover:opacity-90 bg-button-primary hover:bg-button-primary/90 transition-colors shadow-lg"
              >
                {isLoadingSendEmailResetPassword ? "Enviando..." : "Enviar Link de Redefinição"}
              </button>
            </form>
          )}

          {statusSendEmailResetPassword !== "success" && (
            <div className="hidden md:block mt-6 text-center">
              <Link
                to="/"
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 ease-in-out flex items-center justify-center gap-1"
                aria-label="Voltar para a página inicial"
              >
                <MdHome className="h-4 w-4" />
                Voltar para a Home
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
