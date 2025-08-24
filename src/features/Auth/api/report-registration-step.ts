import { api } from "@/lib/axios";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export interface ReportRegistrationStepResponse {
  step: number;
  user_count: number;
}

export async function getReportRegistrationStep(): Promise<ResponseModel<ReportRegistrationStepResponse[]>> {
  const response = await api.get<ResponseModel<ReportRegistrationStepResponse[]>>("/reports/registration-steps");

  return response.data;
}
