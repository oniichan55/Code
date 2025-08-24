import { http, HttpResponse } from "msw";

import { GetStepAddressResponseDataModel } from "@/features/Steps/Model/GetRegistrationAddressStepModel";
import { GetStepDocumentsResponseDataModel } from "@/features/Steps/Model/GetRegistrationDocumentsStepModel";
import { GetStepPaymentResponseDataModel } from "@/features/Steps/Model/GetRegistrationPaymentStepModel";
import { GetStepPersonalResponseDataModel } from "@/features/Steps/Model/GetRegistrationPersonalStepModel";
import { GetStepResponseDataModel } from "@/features/Steps/Model/GetRegistrationStepModel";
import {
  NAME_STEP_GET_REGISTRATION_ADDRESS_STEP,
  NAME_STEP_GET_REGISTRATION_DOCUMENTS_STEP,
  NAME_STEP_GET_REGISTRATION_PAYMENT_STEP,
  NAME_STEP_GET_REGISTRATION_PERSONAL_STEP,
  NAME_STEP_GET_REGISTRATION_STEP,
} from "@/lib/consts";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

export const getRegistrationStepMock = http.get<never, never, ResponseModel<any>>(
  `${import.meta.env.VITE_API_URL}/users/:name/:id`,
  async ({ params }) => {
    const { name } = params;
    if (name === NAME_STEP_GET_REGISTRATION_STEP) {
      return HttpResponse.json(responseRegistrationStep);
    } else if (name === NAME_STEP_GET_REGISTRATION_PERSONAL_STEP) {
      return HttpResponse.json(responseRegistrationPersonalStep);
    } else if (name === NAME_STEP_GET_REGISTRATION_ADDRESS_STEP) {
      return HttpResponse.json(responseRegistrationAddressStep);
    } else if (name === NAME_STEP_GET_REGISTRATION_PAYMENT_STEP) {
      return HttpResponse.json(responseRegistrationPaymentStep);
    } else if (name === NAME_STEP_GET_REGISTRATION_DOCUMENTS_STEP) {
      return HttpResponse.json(responseRegistrationDocumentsStep);
    }
  },
);

const responseRegistrationStep: ResponseModel<GetStepResponseDataModel> = {
  message: "Step data retrieved successfully!",
  data: {
    amount: 1000,
    has_credit_limit: true,
    installment: 7,
    pix_key: "1234567890",
  },
};

const responseRegistrationPersonalStep: ResponseModel<GetStepPersonalResponseDataModel> = {
  message: "Step data retrieved successfully!",
  data: {
    birthdate: "1990-01-01",
    cpf: "62772615090",
    nationality: "BR",
    rg: "123456789",
    id: "1",
  },
};

const responseRegistrationAddressStep: ResponseModel<GetStepAddressResponseDataModel> = {
  message: "Step data retrieved successfully!",
  data: {
    zip_code: "12345678",
    street: "123 Main St",
    number: 123,
    district: "Main",
    city: "Main",
    state: "Main",
    complement: "Main",
    id: "1",
  },
};

const responseRegistrationPaymentStep: ResponseModel<GetStepPaymentResponseDataModel> = {
  message: "Step data retrieved successfully!",
  data: {
    card_number: 5178355681747344,
    card_expiry: "12/25",
    card_cvv: "123",
    card_name: "John Doe",
    id: "1",
  },
};

const responseRegistrationDocumentsStep: ResponseModel<GetStepDocumentsResponseDataModel> = {
  message: "Step data retrieved successfully!",
  data: {
    cardBackPath:
      "https://images.unsplash.com/photo-1745594618508-6e3abfce30ef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    cardFrontPath:
      "https://images.unsplash.com/photo-1745594618508-6e3abfce30ef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    docRgOrCnhPath:
      "https://images.unsplash.com/photo-1745594618508-6e3abfce30ef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    selfieCardBack:
      "https://images.unsplash.com/photo-1745594618508-6e3abfce30ef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    selfieCardPath:
      "https://images.unsplash.com/photo-1745594618508-6e3abfce30ef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    id: "1",
  },
};
