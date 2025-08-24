import { useQuery } from "@tanstack/react-query";

import { getAbandonedCart } from "@/features/Auth/api/get-abandoned-cart";
import { AbandonedCartModel } from "@/features/Auth/Model/AbandonedCartModel";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";
import { useAuth } from "@/provider/AuthProvider";

interface UseGetAbandonedCartProps {
  enabled: boolean;
  page: number;
  size: number;
}

export function useGetAbandonedCart({ enabled, page, size }: UseGetAbandonedCartProps) {
  const { user } = useAuth();

  const {
    data: dataGetAbandonedCart,
    isLoading: isLoadingGetAbandonedCart,
    isError: isErrorGetAbandonedCart,
    status: statusGetAbandonedCart,
    refetch: refetchGetAbandonedCart,
  } = useQuery<ResponseModelPagination<ResponseModelPaginationData<AbandonedCartModel>>>({
    queryKey: ["get-abandoned-cart", page, size],
    queryFn: () => getAbandonedCart({ id: user?.id as number, page, size }),
    enabled,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });
  return {
    dataGetAbandonedCart,
    isLoadingGetAbandonedCart,
    isErrorGetAbandonedCart,
    statusGetAbandonedCart,
    refetchGetAbandonedCart,
  };
}
