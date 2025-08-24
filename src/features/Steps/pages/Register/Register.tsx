import { Check, Trash } from "lucide-react";
import React, { lazy, Suspense, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { Loading } from "@/components/Loading/Loading";
import { Button } from "@/components/ui/button";
import Stepper from "@/features/Auth/components/Stepper/Stepper";
import { useSearchParamsHook } from "@/hook/useSearchParamsHook";
import { initialFormData, useMultiStepStateStore } from "@/provider/MultiStepStateProvider";

const ProfileInfoStepLazy = lazy(() => import("@/features/Steps/ProfileInfoStep"));
const SimulateInfoStepLazy = lazy(() => import("@/features/Steps/SimulateInfoStep"));
const AdditionalDataInfoStepLazy = lazy(() => import("@/features/Steps/AdditionalDataInfoStep"));
const AddressInfoStepLazy = lazy(() => import("@/features/Steps/AddressInfoStep"));
const ConfirmationInfoStepLazy = lazy(() => import("@/features/Steps/ConfirmationInfoStep"));
const CreditInfoStepLazy = lazy(() => import("@/features/Steps/CreditInfoStep"));
const DocumentsInfoStepLazy = lazy(() => import("@/features/Steps/DocumentsInfoStep"));

export type InputStepConfig = {
  name: any;
  placeholder: string;
  icon?: React.ReactNode;
  divClassName?: string;
  format?: (value: string) => string;
  type?: string;
  required?: boolean;
  customComponent?: React.ReactNode;
  onChange?: (value: string) => void;
  disabled?: boolean;
};

const STEPS = [
  {
    title: "Perfil",
    icon: "👤",
    titlePage: "Vamos começar",
    description: "Informe seus dados básicos",
  },
  { title: "Simulação", icon: "🧮", titlePage: "Simulação", description: "Simule o valor do seu empréstimo" },
  { title: "Dados", icon: "📝", titlePage: "Dados", description: "Informe seus dados pessoais" },
  { title: "Endereço", icon: "🏠", titlePage: "Endereço", description: "Informe seu endereço" },
  { title: "Confirmação", icon: "✓", titlePage: "Confirmação", description: "Confirme seus dados" },
  { title: "Pagamento", icon: "💳", titlePage: "Pagamento", description: "Informe seus dados de pagamento" },
  { title: "Documentos", icon: "📎", titlePage: "Documentos", description: "Envie os documentos necessários" },
];

export default function Register() {
  const { handleSearchParams } = useSearchParamsHook();
  const [stepIndex, setStepIndex] = useState(0);
  const { formData, setFormData, verifyAbandonedCart } = useMultiStepStateStore();

  useEffect(() => {
    if (verifyAbandonedCart()) {
      toast.info("Você tem um carrinho abandonado, gostaria de continuar?", {
        className: "relative !p-4",
        autoClose: 20000,
        hideProgressBar: false,
        closeOnClick: true,
        closeButton() {
          return (
            <div className="flex items-center gap-2 absolute bottom-3 right-6 md:right-2">
              <Button
                className="h-fit w-fit text-foreground border border-destructive/20 bg-transparent hover:bg-secondary hover:shadow-md hover:border-destructive hover:text-destructive transition-all py-1 px-1 has-[>svg]:px-2"
                onClick={() => {
                  setFormData(initialFormData);
                }}
              >
                <Trash className="w-4 h-4" />
              </Button>
              <Button
                className="h-fit w-fit text-foreground border border-green-200 bg-transparent hover:bg-secondary hover:shadow-md hover:text-green-600 hover:border-green-600 transition-all py-1 px-1 has-[>svg]:px-2"
                onClick={() => {
                  setStepIndex(formData.step);
                }}
              >
                <Check className="w-4 h-4" />
              </Button>
            </div>
          );
        },
      });
    }
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Stepper */}
      <Stepper stepIndex={stepIndex} setStepIndex={setStepIndex} STEPS={STEPS} />

      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">{STEPS[stepIndex].titlePage}</h1>
        <p className="text-muted-foreground text-sm md:text-base">{`${STEPS[stepIndex].description}`}</p>
      </div>

      {/* Form Steps */}
      <div className="bg-card/90 backdrop-blur-sm rounded-xl py-6 px-2 md:p-8 shadow-xl border border-border">
        <Suspense fallback={<Loading />}>
          {stepIndex === 0 && <ProfileInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} />}
          {stepIndex === 1 && <SimulateInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} />}
          {stepIndex === 2 && <AdditionalDataInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} />}
          {stepIndex === 3 && <AddressInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} />}
          {stepIndex === 4 && <ConfirmationInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} />}
          {stepIndex === 5 && <CreditInfoStepLazy setStepIndex={setStepIndex} stepIndex={stepIndex} />}
          {stepIndex === 6 && (
            <DocumentsInfoStepLazy
              setStepIndex={setStepIndex}
              stepIndex={stepIndex}
              mode={"create"}
              onClose={() => {}}
            />
          )}
        </Suspense>
      </div>

      <div className="mt-6 text-end">
        <p className="text-sm text-muted-foreground">
          Já tem uma conta?{" "}
          <button
            type="button"
            onClick={() => handleSearchParams("page", "login")}
            className="font-medium text-primary hover:text-primary/80 transition-colors cursor-pointer"
          >
            Faça login
          </button>
        </p>
      </div>
    </div>
  );
}
