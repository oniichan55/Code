import { useQuery } from "@tanstack/react-query";

import { getRegistrationStep } from "@/features/Steps/api/get-registration-step";
import { NAME_GET_REGISTRATION_STEP } from "@/lib/consts";

interface GetRegistrationStepHookProps {
  id: number;
  name: string;
  enabled?: boolean;
}

export function useGetRegistrationStep<T>({ id, name, enabled = true }: GetRegistrationStepHookProps) {
  const {
    data: dataVerifyRegistration,
    isLoading: isLoadingVerifyRegistration,
    isError: isErrorVerifyRegistration,
    refetch: refetchVerifyRegistration,
  } = useQuery<T>({
    queryKey: [NAME_GET_REGISTRATION_STEP, id, name],
    queryFn: async () => {
      const response = await getRegistrationStep({ id, name });
      return response.data;
    },
    enabled: enabled,
    refetchOnWindowFocus: false,
    gcTime: 60 * 60 * 1000,
    staleTime: 60 * 60 * 1000,
    retry: 0,
  });
  return { dataVerifyRegistration, isLoadingVerifyRegistration, isErrorVerifyRegistration, refetchVerifyRegistration };
}
