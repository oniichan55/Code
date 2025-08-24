import { useQuery } from "@tanstack/react-query";

import { getListAllUsers } from "@/features/Auth/api/get-list-all-users";

interface UseGetListAllUsersProps {
  enabled: boolean;
  page: number;
  size: number;
}

export function useGetListAllUsers({ enabled, page, size }: UseGetListAllUsersProps) {
  const {
    data: dataGetListAllUsers,
    isLoading: isLoadingGetListAllUsers,
    isError: isErrorGetListAllUsers,
    status: statusGetListAllUsers,
    refetch: refetchGetListAllUsers,
  } = useQuery({
    queryKey: ["get-list-all-users", page, size],
    queryFn: () => getListAllUsers({ page, size }),
    enabled,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });
  return {
    dataGetListAllUsers,
    isLoadingGetListAllUsers,
    isErrorGetListAllUsers,
    statusGetListAllUsers,
    refetchGetListAllUsers,
  };
}
