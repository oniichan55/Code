import { api } from "@/lib/axios";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

import { AbandonedCartModel } from "../Model/AbandonedCartModel";

interface GetAllAbandonedCartProps {
  page: number;
  size: number;
}

export async function getAllAbandonedCart({ page, size }: GetAllAbandonedCartProps) {
  const response = await api.get<ResponseModelPagination<ResponseModelPaginationData<AbandonedCartModel>>>(
    `/registration?page=${page}&size=${size}`,
  );
  return response.data;
}
