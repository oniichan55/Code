import { UserModel } from "@/features/Auth/Model/UserModel";
import { api } from "@/lib/axios";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

interface GetListAllUsersProps {
  page: number;
  size: number;
}

export async function getListAllUsers({ page, size }: GetListAllUsersProps) {
  const response = await api.get<ResponseModelPagination<ResponseModelPaginationData<UserModel>>>("/users", {
    params: {
      page,
      size,
    },
  });

  return response.data;
}
