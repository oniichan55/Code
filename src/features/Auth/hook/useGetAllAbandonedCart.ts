import { useQuery } from "@tanstack/react-query";

import { getAllAbandonedCart } from "@/features/Auth/api/get-all-abandoned-cart";
import { AbandonedCartModel } from "@/features/Auth/Model/AbandonedCartModel";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

interface UseGetAllAbandonedCartProps {
  enabled: boolean;
  page: number;
  size: number;
}

export function useGetAllAbandonedCart({ enabled, page, size }: UseGetAllAbandonedCartProps) {
  const {
    data: dataGetAllAbandonedCart,
    isLoading: isLoadingGetAllAbandonedCart,
    isError: isErrorGetAllAbandonedCart,
    status: statusGetAllAbandonedCart,
    refetch: refetchGetAllAbandonedCart,
  } = useQuery<ResponseModelPagination<ResponseModelPaginationData<AbandonedCartModel>>>({
    queryKey: ["get-all-abandoned-cart", page, size],
    queryFn: () => getAllAbandonedCart({ page, size }),
    enabled,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });
  return {
    dataGetAllAbandonedCart,
    isLoadingGetAllAbandonedCart,
    isErrorGetAllAbandonedCart,
    statusGetAllAbandonedCart,
    refetchGetAllAbandonedCart,
  };
}
