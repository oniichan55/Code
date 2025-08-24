import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useCallback, useMemo } from "react";
import { useForm, UseFormReset } from "react-hook-form";
import { FaCalendarAlt, FaGlobe, FaHashtag, FaIdCard } from "react-icons/fa";

import { Alert } from "@/components/ui/alert";
import { AdditionalForm } from "@/features/Steps/components/FormsSteps/AdditionalForm";
import { useGetRegistrationStep } from "@/features/Steps/hook/useGetRegistrationStep";
import { useSubmitHandler } from "@/features/Steps/hook/useSubmitHandler";
import { FieldMap, useSyncStepData } from "@/features/Steps/hook/useSyncStepData";
import { useUpdateLogin } from "@/features/Steps/hook/useUpdateLogin";
import { GetStepPersonalResponseDataModel } from "@/features/Steps/Model/GetRegistrationPersonalStepModel";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import {
  AdditionalDataInfo,
  additionalDataSchema,
  defaultAdditionalDataValues,
} from "@/features/Steps/Validations/AdditionalDataValidation";
import { NAME_GET_REGISTRATION_STEP, NAME_STEP_GET_REGISTRATION_PERSONAL_STEP } from "@/lib/consts";
import { formatCPF, formatRG } from "@/lib/formats";
import { updateOptimisticQueryAndGlobalState, updateVerifyRegistration } from "@/lib/utils";
import { useAuth } from "@/provider/AuthProvider";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

const REGISTRATION_STEP_ADDITIONAL_DATA = 3; // Step index for API

interface AdditionalDataInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
  mode?: "create" | "edit";
}

interface PayloadData {
  id: number;
  birthdate: string;
  nationality: string;
  cpf: string;
  rg: string;
}

interface ResponseData {
  userData: PayloadData;
  name?: string;
}

export default function AdditionalDataInfoStep({
  setStepIndex,
  stepIndex,
  mode = "create",
}: AdditionalDataInfoStepProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AdditionalDataInfo>({
    resolver: zodResolver(additionalDataSchema),
    defaultValues: defaultAdditionalDataValues,
  });
  const { mutateUpdate, isLoadingUpdate } = useUpdateLogin();
  const { user, idAbandonedCart } = useAuth();
  const { dataVerifyRegistration: stepDataPersonal, refetchVerifyRegistration: refetchVerifyPersonal } =
    useGetRegistrationStep<GetStepPersonalResponseDataModel>({
      id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id) || 0,
      name: NAME_STEP_GET_REGISTRATION_PERSONAL_STEP,
      enabled: mode === "edit",
    });
  const { getFormDataSlice, updateFormData, formData } = useMultiStepStateStore();
  const inputsStep = useMemo<InputStepConfig[]>(
    () => [
      {
        name: "dateOfBirth",
        placeholder: "Data de Nascimento",
        icon: <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        type: "date",
        divClassName: "md:col-span-1",
      },
      {
        name: "cpf",
        placeholder: "CPF",
        icon: <FaHashtag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        format: formatCPF,
        divClassName: "md:col-span-1",
      },
      {
        name: "nationality",
        placeholder: "Nacionalidade",
        icon: <FaGlobe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        divClassName: "md:col-span-1 hidden",
      },
      {
        name: "rg",
        placeholder: "RG",
        icon: <FaIdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        divClassName: "md:col-span-1",
        format: formatRG,
      },
    ],
    [],
  );
  const fieldMap = useMemo(
    () => ({
      dateOfBirth: "birthdate",
      cpf: "cpf",
      rg: "rg",
      nationality: "nationality",
    }),
    [],
  );
  const dataStep = stepDataPersonal?.cpf
    ? {
        ...stepDataPersonal,
        cpf: formatCPF(stepDataPersonal.cpf),
      }
    : formData;

  useSyncStepData({
    stepData: dataStep as GetStepPersonalResponseDataModel,
    getGlobalStateValue: (key) => getFormDataSlice([key])[key],
    updateGlobalState: updateFormData,
    reset: reset as UseFormReset<AdditionalDataInfo>,
    fieldMap: fieldMap as FieldMap<AdditionalDataInfo, GetStepPersonalResponseDataModel>,
  });

  const handleSuccess = useCallback(
    (data: ResponseData) => {
      const queryKey = [NAME_GET_REGISTRATION_STEP, Number(user?.id), NAME_STEP_GET_REGISTRATION_PERSONAL_STEP];
      const id = mode === "edit" ? Number(idAbandonedCart) : Number(user?.id);
      const { userData } = data;
      const dataFromForm: AdditionalDataInfo = {
        dateOfBirth: userData.birthdate,
        nationality: userData.nationality,
        cpf: userData.cpf,
        rg: userData.rg,
      };

      if (mode === "create") {
        refetchVerifyPersonal();
      }

      updateOptimisticQueryAndGlobalState(
        queryClient,
        updateFormData,
        queryKey,
        dataFromForm,
        REGISTRATION_STEP_ADDITIONAL_DATA,
      );
      updateVerifyRegistration(String(id), REGISTRATION_STEP_ADDITIONAL_DATA);
      handleNextClick();
    },
    [mode, refetchVerifyPersonal, idAbandonedCart, user?.id, updateFormData],
  );

  const { submit, isLoading } = useSubmitHandler({
    mutation: mutateUpdate,
    onSuccess: handleSuccess,
    isLoading: isLoadingUpdate,
    onError: (error) => {
      console.error("Erro na mutação submit:", error);
    },
  });

  const handleBackClick = useCallback(() => {
    setStepIndex(stepIndex - 1);
  }, [setStepIndex, stepIndex]);

  const handleNextClick = useCallback(() => {
    setStepIndex(stepIndex + 1);
  }, [setStepIndex, stepIndex]);

  async function onSubmit(data: AdditionalDataInfo) {
    const { dateOfBirth, nationality, cpf, rg } = data;
    const payloadData = {
      id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
      birthdate: dateOfBirth,
      nationality,
      cpf: cpf.replace(/\D/g, ""),
      rg: rg.replace(/\D/g, ""),
      step: REGISTRATION_STEP_ADDITIONAL_DATA,
    };

    if (isLoading) return;

    await submit({ userData: payloadData, name: "personal" });
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 w-full max-w-2xl mx-auto"
    >
      <Alert className="block bg-blue-900/20 border-blue-700">
        <div className="flex items-start gap-3">
          <FaIdCard className="h-5 w-5 text-blue-400 mt-0.5" />
          <div>
            <p className="text-sm text-blue-200">Preencha todos os campos com seus dados pessoais</p>
          </div>
        </div>
      </Alert>

      <AdditionalForm
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        control={control}
        inputConfigs={inputsStep}
        handleBackClick={handleBackClick}
        isLoadingUpdate={isLoadingUpdate}
        errors={errors}
      />
    </motion.div>
  );
}
