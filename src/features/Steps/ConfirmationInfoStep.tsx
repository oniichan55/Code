import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { HandCoins, Info, WalletCards } from "lucide-react";
import { useCallback, useMemo } from "react";
import { useForm, UseFormReset } from "react-hook-form";

import { ConfirmationForm } from "@/features/Steps/components/FormsSteps/ConfirmationForm";
import { useGetRegistrationStep } from "@/features/Steps/hook/useGetRegistrationStep";
import { useSubmitHandler } from "@/features/Steps/hook/useSubmitHandler";
import { FieldMap, useSyncStepData } from "@/features/Steps/hook/useSyncStepData";
import { useUpdateLogin } from "@/features/Steps/hook/useUpdateLogin";
import { GetStepResponseDataModel } from "@/features/Steps/Model/GetRegistrationStepModel";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import {
  ConfirmationInfoData,
  confirmationInfoSchema,
  defaultConfirmationInfoValues,
} from "@/features/Steps/Validations/ConfirmationInfoValidation";
import { NAME_GET_REGISTRATION_STEP, NAME_STEP_GET_REGISTRATION_STEP } from "@/lib/consts";
import { formatCurrency, parseCurrency } from "@/lib/formats";
import { updateOptimisticQueryAndGlobalState, updateVerifyRegistration } from "@/lib/utils";
import { useAuth } from "@/provider/AuthProvider";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

const REGISTRATION_STEP_CONFIRMATION = 5; // Step index for API

interface ConfirmationInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
  mode?: "edit" | "create";
}

interface PayloadData {
  id: number;
  amount: number;
  installment: number;
  pixKey: string;
  hasCreditLimit: boolean;
  step: number;
  status: string;
}

interface ResponseData {
  userData: PayloadData;
  name?: string;
}

export default function ConfirmationInfoStep({ setStepIndex, stepIndex, mode = "create" }: ConfirmationInfoStepProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ConfirmationInfoData>({
    resolver: zodResolver(confirmationInfoSchema),
    defaultValues: defaultConfirmationInfoValues,
  });
  const { mutateUpdate, isLoadingUpdate } = useUpdateLogin();
  const { user, idAbandonedCart } = useAuth();
  const { dataVerifyRegistration: stepDataSimulate } = useGetRegistrationStep<GetStepResponseDataModel>({
    id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
    name: NAME_STEP_GET_REGISTRATION_STEP,
    enabled: mode === "edit",
  });
  const { getFormDataSlice, updateFormData, formData } = useMultiStepStateStore();
  const inputsStep: InputStepConfig[] = useMemo(
    () => [
      {
        name: "pixKey",
        icon: <Info className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        placeholder: "Chave Pix para Recebimento",
        type: "text",
        divClassName: "md:col-span-2 space-y-2",
      },
      {
        name: "loanAmount",
        icon: <HandCoins className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        placeholder: "Valor do Empréstimo (R$)",
        format: formatCurrency,
        type: "text",
        divClassName: "md:col-span-2 space-y-2",
        disabled: true,
      },
      {
        name: "selectedInstallment",
        icon: <WalletCards className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        placeholder: "Número de Parcelas",
        type: "text",
        divClassName: "md:col-span-2 space-y-2",
        disabled: true,
      },
    ],
    [],
  );
  const fieldMap = useMemo(
    () => ({
      pixKey: "pixKey",
      hasCreditLimit: "hasCreditLimit",
      loanAmount: "loanAmount",
      selectedInstallment: "selectedInstallment",
    }),
    [],
  );

  const dataStep = stepDataSimulate?.pix_key
    ? {
        ...stepDataSimulate,
        pixKey: stepDataSimulate?.pix_key,
        hasCreditLimit: stepDataSimulate?.has_credit_limit,
      }
    : formData;

  useSyncStepData({
    stepData: dataStep as GetStepResponseDataModel,
    getGlobalStateValue: (key) => getFormDataSlice([key])[key],
    updateGlobalState: updateFormData,
    reset: reset as UseFormReset<ConfirmationInfoData>,
    fieldMap: fieldMap as FieldMap<ConfirmationInfoData, GetStepResponseDataModel>,
  });

  const handleNextClick = useCallback(() => {
    setStepIndex(stepIndex + 1);
  }, [setStepIndex, stepIndex]);

  const handleBackClick = useCallback(() => {
    setStepIndex(stepIndex - 1);
  }, [setStepIndex, stepIndex]);

  const handleSuccess = useCallback(
    (data: ResponseData) => {
      const id = mode === "edit" ? Number(idAbandonedCart) : Number(user?.id);
      const { userData } = data;

      const queryKey = [NAME_GET_REGISTRATION_STEP, id, NAME_STEP_GET_REGISTRATION_STEP];
      const dataFromForm: ConfirmationInfoData = {
        hasCreditLimit: userData.hasCreditLimit,
        pixKey: userData.pixKey,
        loanAmount: formatCurrency(userData.amount),
        selectedInstallment: userData.installment.toString(),
      };

      updateOptimisticQueryAndGlobalState(
        queryClient,
        updateFormData,
        queryKey,
        dataFromForm,
        REGISTRATION_STEP_CONFIRMATION,
      );
      updateVerifyRegistration(String(id), REGISTRATION_STEP_CONFIRMATION);
      handleNextClick();
    },
    [handleNextClick, idAbandonedCart, user?.id, mode],
  );

  const { submit, isLoading: isLoadingSubmit } = useSubmitHandler({
    mutation: mutateUpdate,
    onSuccess: handleSuccess,
    isLoading: isLoadingUpdate,
    onError: (error) => {
      console.error("Erro na mutação submit:", error);
    },
  });

  const onSubmit = useCallback(
    async (data: ConfirmationInfoData) => {
      const { loanAmount, selectedInstallment } = getFormDataSlice(["loanAmount", "selectedInstallment"]);
      const { pixKey, hasCreditLimit } = data;

      const payloadData: PayloadData = {
        id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
        amount: parseCurrency(loanAmount) as number,
        installment: Number(selectedInstallment),
        step: REGISTRATION_STEP_CONFIRMATION,
        status: "init",
        pixKey,
        hasCreditLimit,
      };

      if (isLoadingSubmit) return;

      await submit({ userData: payloadData });
    },
    [user?.id, mode],
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto"
    >
      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-bold text-white">Confirmação Final</h2>
        <p className="text-gray-400">Revise seus dados e confirme o empréstimo</p>
      </div>

      <ConfirmationForm
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        control={control}
        inputConfigs={inputsStep}
        handleBackClick={handleBackClick}
        isLoadingRegister={isLoadingUpdate}
        errors={errors}
      />
    </motion.div>
  );
}
