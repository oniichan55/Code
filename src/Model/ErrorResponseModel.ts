type ErrorDetails = {
  message: string;
  details: string;
  status: string;
  timestamp: string;
};

export type ErrorResponseModel = {
  message: string;
  errors: ErrorDetails;
  success: boolean;
};
