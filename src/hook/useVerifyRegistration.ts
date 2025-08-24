import { useQuery } from "@tanstack/react-query";

import { verifyRegistration } from "@/api/verify-registration";
import { useAuth } from "@/provider/AuthProvider";

export function useVerifyRegistration(id: number, enabled = false) {
  const { setVerifyRegistration } = useAuth();

  const {
    isLoading: isLoadingVerify,
    isError: isErrorVerify,
    refetch: refetchVerify,
  } = useQuery({
    queryKey: ["verify-registration", id],
    queryFn: async () => {
      const response = await verifyRegistration({ id });
      setVerifyRegistration(response.data);
      return response;
    },
    enabled: enabled,
    gcTime: 60 * 60 * 1000,
    staleTime: 60 * 60 * 1000,
    retry: 0,
  });
  return { isLoadingVerify, isErrorVerify, refetchVerify };
}
