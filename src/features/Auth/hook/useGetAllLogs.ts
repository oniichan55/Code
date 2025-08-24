import { useQuery } from "@tanstack/react-query";

import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

import { getAllLogs } from "../api/getAllLogs";
import { LogModel } from "../Model/LogModel";

interface UseGetAllLogsProps {
  enabled: boolean;
  page: number;
  size: number;
}

export function useGetAllLogs({ enabled, page, size }: UseGetAllLogsProps) {
  const {
    data: dataLogs,
    isLoading: isLoadingLogs,
    isError: isErrorLogs,
    status: statusLogs,
    refetch: refetchLogs,
  } = useQuery<ResponseModelPagination<ResponseModelPaginationData<LogModel>>>({
    queryKey: ["get-all-logs", page, size],
    queryFn: () => getAllLogs({ page, size }),
    enabled,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });

  return {
    dataLogs,
    isLoadingLogs,
    isErrorLogs,
    statusLogs,
    refetchLogs,
  };
}
