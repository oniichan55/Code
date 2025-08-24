import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaLock } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { Link } from "react-router";

import InputForm from "@/components/InputForm/InputForm";
import { useLogin } from "@/features/Steps/hook/useLogin";
import { useSearchParamsHook } from "@/hook/useSearchParamsHook";

import { defaultValuesFormDataLogin, FormDataLogin, formSchema } from "../Validations/ValidationLogin";

export default function Login() {
  const { handleSearchParams } = useSearchParamsHook();
  const { isLoadingLogin, mutateLogin } = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormDataLogin>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValuesFormDataLogin,
  });

  async function submit(data: FormDataLogin) {
    await mutateLogin(data);
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-foreground w-fit mx-auto">Bem-vindo</h1>
        <p className="text-muted-foreground text-sm md:text-base">Acesse sua conta</p>
      </div>

      <form onSubmit={handleSubmit(submit)} className="space-y-4 w-full">
        <div className="space-y-4">
          <InputForm
            icon={<MdOutlineEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />}
            errors={errors}
            control={control}
            name="email"
            placeholder="E-mail"
          />

          <div className="relative">
            <InputForm
              icon={<FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />}
              errors={errors}
              control={control}
              name="password"
              placeholder="Senha"
              type={showPassword ? "text" : "password"}
            />
            <button
              type="button"
              className="h-7 w-7 flex items-center justify-center md:h-auto md:w-auto absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              name="showPassword"
              aria-label="Mostrar senha"
              onClick={() => setShowPassword(!showPassword)}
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

          <div className="flex items-center justify-end">
            <Link to="/reset-password">
              <button type="button" className="text-sm text-primary hover:text-primary/80 cursor-pointer">
                Esqueceu a senha?
              </button>
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoadingLogin}
          className="w-full flex items-center justify-center cursor-pointer gap-2 py-3 px-4 rounded-lg font-semibold text-primary-foreground hover:opacity-90 bg-button-primary hover:bg-button-primary/90 transition-colors shadow-lg"
        >
          {isLoadingLogin ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-e-transparent" />
              <span>Entrando...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                />
              </svg>
              <span>Entrar</span>
            </>
          )}
        </button>

        <p className="text-center text-xs md:text-sm text-muted-foreground">
          Não tem uma conta?{" "}
          <button
            type="button"
            className="font-medium text-primary hover:text-primary/80 cursor-pointer"
            onClick={() => handleSearchParams("page", "register")}
          >
            Inscreva-se
          </button>
        </p>
      </form>
    </div>
  );
}
