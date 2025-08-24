export interface VerifyRegistrationModel {
  message: string;
  data: VerifyRegistrationDataModel;
  success: boolean;
}

export interface VerifyRegistrationDataModel {
  step: string;
  id: number;
  status: string;
}
