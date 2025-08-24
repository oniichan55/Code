import { useQuery } from "@tanstack/react-query";

import { getCEP } from "@/features/Steps/api/getCEP";
import { AddressViaCepModel } from "@/features/Steps/Model/AddressModel";

export function useCep(zipCode: string) {
  const {
    isLoading: isLoadingCep,
    isError: isErrorCep,
    refetch: refetchCep,
    data: dataCep,
  } = useQuery<AddressViaCepModel, Error, AddressViaCepModel>({
    queryKey: ["cep", zipCode],
    queryFn: async () => getCEP({ zipCode }),
    enabled: zipCode.length === 8,
    retry: 0,
  });
  return { isLoadingCep, isErrorCep, refetchCep, dataCep };
}
