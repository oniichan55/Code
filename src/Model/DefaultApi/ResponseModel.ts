export interface ResponseModel<T> {
  data: T;
  message: string;
  error?: string;
  success?: boolean;
}

export interface ResponseModelPagination<T> {
  message: string;
  data: T;
  success: boolean;
}

export interface ResponseModelPaginationData<T> {
  content: T[];
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
