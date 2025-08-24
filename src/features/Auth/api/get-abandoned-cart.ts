import { api } from "@/lib/axios";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

import { AbandonedCartModel } from "../Model/AbandonedCartModel";

interface GetAbandonedCartProps {
  id: number;
  page: number;
  size: number;
}

export async function getAbandonedCart({ id, page, size }: GetAbandonedCartProps) {
  const response = await api.get<ResponseModelPagination<ResponseModelPaginationData<AbandonedCartModel>>>(
    `/registration/abandoned/${id}?page=${page}&size=${size}`,
  );
  return response.data;
}
