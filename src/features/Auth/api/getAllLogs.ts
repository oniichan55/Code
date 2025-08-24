import { api } from "@/lib/axios";
import { ResponseModelPagination, ResponseModelPaginationData } from "@/Model/DefaultApi/ResponseModel";

import { LogModel } from "../Model/LogModel";

interface GetAllLogsProps {
  page: number;
  size: number;
}

export async function getAllLogs({ page, size }: GetAllLogsProps) {
  const response = await api.get<ResponseModelPagination<ResponseModelPaginationData<LogModel>>>("/tracking", {
    params: {
      page,
      size,
    },
  });
  return response.data;
}
