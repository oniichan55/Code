import { useQuery } from "@tanstack/react-query";

import {
  getReportRegistrationStep,
  ReportRegistrationStepResponse,
} from "@/features/Auth/api/report-registration-step";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export function useGetReportRegistrationStep() {
  const {
    data: dataGetReportRegistrationStep,
    isLoading: isLoadingGetReportRegistrationStep,
    isError: isErrorGetReportRegistrationStep,
    status: statusGetReportRegistrationStep,
    refetch: refetchGetReportRegistrationStep,
  } = useQuery<ResponseModel<ReportRegistrationStepResponse[]>>({
    queryKey: ["get-report-registration-step"],
    queryFn: () => getReportRegistrationStep(),
    staleTime: 1000 * 60 * 60 * 24,
  });
  return {
    dataGetReportRegistrationStep,
    isLoadingGetReportRegistrationStep,
    isErrorGetReportRegistrationStep,
    statusGetReportRegistrationStep,
    refetchGetReportRegistrationStep,
  };
}
