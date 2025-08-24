import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { useMemo } from "react";

import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

interface UseSubmitHandlerProps<TData, TError, TVariables> {
  mutation: UseMutateAsyncFunction<TData, TError, TVariables, unknown>;
  onSuccess?: (data: TVariables, res: ResponseModel<TData>) => void;
  onError?: (error: TError) => void;
  isLoading?: boolean;
}

export function useSubmitHandler<TData, TError, TVariables>({
  mutation,
  onSuccess,
  onError,
  isLoading,
}: UseSubmitHandlerProps<TData, TError, TVariables>) {
  const handleSubmit = useMemo(
    () => async (data: TVariables) => {
      if (isLoading) return;
      try {
        const res: Awaited<ReturnType<typeof mutation>> = await mutation(data);
        onSuccess?.(data, res as ResponseModel<TData>);
      } catch (error) {
        onError?.(error as TError);
      }
    },
    [mutation, onSuccess, onError, isLoading],
  );

  return {
    submit: handleSubmit,
    isLoading,
  };
}
