// ProfileInfoStep.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { FaPhone, FaUser } from "react-icons/fa";
import { MdOutlineEmail, MdPayment } from "react-icons/md";
import { useSearchParams } from "react-router";

import { Alert } from "@/components/ui/alert";
import ProfileForm from "@/features/Steps/components/FormsSteps/ProfileForm";
import { useRegister } from "@/features/Steps/hook/useRegister";
import { formatCurrency, formatPhone, parseCurrency } from "@/lib/formats";
import { RequestModel } from "@/Model/DefaultApi/RequestModel";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";

import { InputStepConfig } from "./pages/Register/Register";
import { defaultProfileInfoValues, ProfileInfoData, profileInfoSchema } from "./Validations/ProfileInfoValidation";
import { defaultValuesFormDataRegister } from "./Validations/ValidationRegister";

const REGISTRATION_STEP_PROFILE = 1;

interface ProfileInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
}

export type ProfileRequestData = {
  amount: number;
  fullname: string;
} & RequestModel &
  Omit<ProfileInfoData, "loanAmount" | "fullName">;

export default function ProfileInfoStep({ setStepIndex, stepIndex }: ProfileInfoStepProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileInfoData>({
    resolver: zodResolver(profileInfoSchema),
    defaultValues: defaultProfileInfoValues,
  });
  const { mutateRegister, isLoadingRegister, statusRegister } = useRegister();
  const { updateFormData, getFormDataSlice, formData } = useMultiStepStateStore();
  const [searchParams] = useSearchParams();

  const inputsStep = useMemo<InputStepConfig[]>(
    () => [
      {
        name: "fullName",
        placeholder: "Nome Completo",
        icon: <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />,
        divClassName: "col-span-2",
      },
      {
        name: "email",
        placeholder: "E-mail",
        icon: <MdOutlineEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />,
        divClassName: "col-span-2",
      },
      {
        name: "phone",
        placeholder: "Celular",
        icon: <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />,
        format: formatPhone,
        divClassName: "col-span-2",
        required: false,
      },
      {
        name: "loanAmount",
        placeholder: "Valor do Empréstimo Desejado",
        icon: <MdPayment className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />,
        format: formatCurrency,
        divClassName: "col-span-2",
      },
    ],
    [],
  );

  useEffect(() => {
    const amount = searchParams.get("valor");

    resetFormData(Number(amount));
  }, [formData]);

  function resetFormData(amount: number) {
    const { loanAmount, email, fullName, phone } = getFormDataSlice(["loanAmount", "email", "fullName", "phone"]);
    reset({
      loanAmount: formatCurrency(amount) || loanAmount || "",
      email: email || "",
      fullName: fullName || "",
      phone: phone || "",
    });
  }

  const handleNextClick = useCallback(() => {
    setStepIndex(stepIndex + 1);
  }, [setStepIndex, stepIndex]);

  const onSubmit = useCallback(
    async (data: ProfileInfoData) => {
      if (statusRegister === "idle" || statusRegister === "error") {
        const { loanAmount, fullName, ...rest } = data;
        const payloadData: ProfileRequestData = {
          fullname: fullName,
          amount: parseCurrency(loanAmount) || 0,
          status: "init",
          step: REGISTRATION_STEP_PROFILE,
          ...rest,
        };

        await mutateRegister(payloadData);
        if (!isLoadingRegister) {
          updateFormData({
            ...defaultValuesFormDataRegister,
            fullName: fullName,
            email: rest.email,
            phone: rest.phone,
            loanAmount,
            step: REGISTRATION_STEP_PROFILE,
          });

          handleNextClick();
        }
      }
    },
    [statusRegister, mutateRegister, updateFormData, setStepIndex, isLoadingRegister],
  );

  return (
    <div className="space-y-6">
      <Alert variant="default" className="bg-primary/10 border-primary/20 hidden md:block">
        <div className="flex flex-col items-start gap-3">
          <div className="w-full items-center gap-2 mt-0.5 hidden md:flex">
            <FaUser className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-foreground">Informações Pessoais</h3>
          </div>
          <div className="w-full">
            <p className="text-sm text-muted-foreground w-fit">Preencha os campos abaixo</p>
          </div>
        </div>
      </Alert>

      <ProfileForm
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        control={control}
        inputConfigs={inputsStep}
        isLoadingRegister={isLoadingRegister}
        errors={errors}
      />
    </div>
  );
}
