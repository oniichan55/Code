import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Building, MapPinHouse } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm, UseFormReset } from "react-hook-form";
import { FaHashtag, FaHome, FaMapMarkerAlt } from "react-icons/fa";
import { GiDoubleStreetLights } from "react-icons/gi";
import { GrStreetView } from "react-icons/gr";
import { toast } from "react-toastify";

import { Loading } from "@/components/Loading/Loading";
import { AddressForm } from "@/features/Steps/components/FormsSteps/AddressForm";
import { useCep } from "@/features/Steps/hook/useCep";
import { useGetRegistrationStep } from "@/features/Steps/hook/useGetRegistrationStep";
import { useSubmitHandler } from "@/features/Steps/hook/useSubmitHandler";
import { FieldMap, useSyncStepData } from "@/features/Steps/hook/useSyncStepData";
import { useUpdateLogin } from "@/features/Steps/hook/useUpdateLogin";
import { GetStepAddressResponseDataModel } from "@/features/Steps/Model/GetRegistrationAddressStepModel";
import { InputStepConfig } from "@/features/Steps/pages/Register/Register";
import {
  AddressInfoData,
  addressInfoSchema,
  defaultAddressInfoValues,
} from "@/features/Steps/Validations/AddressInfoValidation";
import { useLoading } from "@/hook/useLoading";
import { NAME_GET_REGISTRATION_STEP, NAME_STEP_GET_REGISTRATION_ADDRESS_STEP } from "@/lib/consts";
import { formatZipCode } from "@/lib/formats";
import { updateOptimisticQueryAndGlobalState } from "@/lib/utils";
import { useAuth } from "@/provider/AuthProvider";
import { useMultiStepStateStore } from "@/provider/MultiStepStateProvider";
import { queryClient } from "@/provider/TansTackProvider";

const REGISTRATION_STEP_ADDRESS_DATA = 4; // Step index for API

interface AddressInfoStepProps {
  setStepIndex: (index: number) => void;
  stepIndex: number;
  mode?: "edit" | "create";
}

interface PayloadData {
  id?: number;
  street?: string;
  zipCode: string;
  number?: string;
  step: number;
  complement?: string;
  district?: string;
  city?: string;
  state?: string;
}

interface ResponseData {
  userData: PayloadData;
  name?: string;
}

export default function AddressInfoStep({ setStepIndex, stepIndex, mode = "create" }: AddressInfoStepProps) {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<AddressInfoData>({
    resolver: zodResolver(addressInfoSchema),
    defaultValues: defaultAddressInfoValues,
  });
  const [zipCode, setZipCode] = useState("");
  const { mutateUpdate, isLoadingUpdate } = useUpdateLogin();
  const { user, idAbandonedCart } = useAuth();
  const { dataVerifyRegistration: stepDataAddress, refetchVerifyRegistration: refetchVerifyAddress } =
    useGetRegistrationStep<GetStepAddressResponseDataModel>({
      id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id) || 0,
      name: NAME_STEP_GET_REGISTRATION_ADDRESS_STEP,
      enabled: mode === "edit",
    });
  const { isErrorCep, dataCep, isLoadingCep } = useCep(zipCode);
  const { startLoading, stopLoading, isLoading } = useLoading();
  const { getFormDataSlice, updateFormData, formData } = useMultiStepStateStore();

  const inputsStep = useMemo<InputStepConfig[]>(
    () => [
      {
        name: "zipCode",
        placeholder: "CEP",
        icon: <FaHashtag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        format: formatZipCode,
        required: false,
        onChange: handleChangeZipCode,
        divClassName: "md:col-span-2",
      },
      {
        name: "address",
        placeholder: "Endereço",
        icon: <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        divClassName: "md:col-span-2",
        required: false,
      },
      {
        name: "houseNumber",
        placeholder: "Número",
        icon: <FaHome className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        required: false,
        type: "number",
      },
      {
        name: "complement",
        placeholder: "Complemento",
        icon: <GrStreetView className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        required: false,
      },
      {
        name: "district",
        placeholder: "Bairro",
        icon: <GiDoubleStreetLights className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        required: false,
      },
      {
        name: "city",
        placeholder: "Cidade",
        icon: <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        required: false,
      },
      {
        name: "state",
        placeholder: "Estado",
        icon: <MapPinHouse className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />,
        required: false,
        divClassName: "md:col-span-2",
      },
    ],
    [],
  );
  const fieldMap = useMemo(
    () => ({
      address: "street",
      zipCode: "zip_code",
      houseNumber: "number",
      complement: "complement",
      district: "district",
      city: "city",
      state: "state",
    }),
    [],
  );
  const dataStep: any = stepDataAddress?.zip_code
    ? {
        ...stepDataAddress,
        number: stepDataAddress.number.toString(),
        zipCode: formatZipCode(stepDataAddress.zip_code),
      }
    : formData;

  useSyncStepData({
    stepData: dataStep as GetStepAddressResponseDataModel,
    getGlobalStateValue: (key) => getFormDataSlice([key])[key],
    updateGlobalState: updateFormData,
    reset: reset as UseFormReset<AddressInfoData>,
    fieldMap: fieldMap as FieldMap<AddressInfoData, GetStepAddressResponseDataModel>,
  });

  useEffect(() => {
    if (zipCode.length === 8) {
      startLoading();

      if (dataCep && !isLoadingCep) {
        setValue("address", dataCep.logradouro || "");
        setValue("city", dataCep.localidade || "");
        setValue("state", dataCep.estado || "");
        setValue("district", dataCep.bairro || "");
        stopLoading();
      }

      if (isErrorCep) {
        toast.error("CEP não encontrado");
      }
    }
  }, [dataCep, isLoadingCep, isErrorCep]);

  const handleNextClick = useCallback(() => {
    setStepIndex(stepIndex + 1);
  }, [setStepIndex, stepIndex]);

  const handleBackClick = useCallback(() => {
    setStepIndex(stepIndex - 1);
  }, [setStepIndex, stepIndex]);

  const handleSuccess = useCallback(
    (data: ResponseData) => {
      const id = mode === "edit" ? Number(idAbandonedCart) : Number(user?.id);
      const queryKey = [NAME_GET_REGISTRATION_STEP, id, NAME_STEP_GET_REGISTRATION_ADDRESS_STEP];
      const { userData } = data;
      const dataFromForm: AddressInfoData = {
        address: userData.street,
        zipCode: userData.zipCode,
        houseNumber: userData.number,
        complement: userData.complement,
        district: userData.district,
        city: userData.city,
        state: userData.state,
      };

      if (mode === "create") {
        refetchVerifyAddress();
      }

      updateOptimisticQueryAndGlobalState(
        queryClient,
        updateFormData,
        queryKey,
        dataFromForm,
        REGISTRATION_STEP_ADDRESS_DATA,
      );
      handleNextClick();
    },
    [handleNextClick, mode, idAbandonedCart, user?.id, refetchVerifyAddress],
  );

  const { submit, isLoading: isLoadingSubmit } = useSubmitHandler({
    mutation: mutateUpdate,
    onSuccess: handleSuccess,
    isLoading: isLoadingUpdate,
    onError: (error) => {
      console.error("Erro na mutação edit:", error);
    },
  });

  const onSubmit = useCallback(
    async (data: AddressInfoData) => {
      const { address, houseNumber, zipCode, ...rest } = data;
      const payloadData: PayloadData = {
        id: mode === "edit" ? Number(idAbandonedCart) : Number(user?.id),
        street: address || undefined,
        zipCode: zipCode?.replace(/\\D/g, "") || "",
        number: houseNumber || undefined,
        step: REGISTRATION_STEP_ADDRESS_DATA,
        ...rest,
      };

      if (isLoadingSubmit) return;

      await submit({ userData: payloadData, name: "address" });
    },
    [submit, isLoadingSubmit, user?.id, mode],
  );

  function handleChangeZipCode(value: string) {
    setValue("zipCode", value);
    setZipCode(value.replace("-", ""));
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex flex-col gap-6 w-full max-w-2xl mx-auto"
      >
        <AddressForm
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          control={control}
          inputConfigs={inputsStep}
          handleBackClick={handleBackClick}
          isLoadingUpdate={isLoadingUpdate}
          errors={errors}
        />
      </motion.div>
      {isLoading && <Loading />}
    </>
  );
}
