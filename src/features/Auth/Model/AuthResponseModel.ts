import { RequestModel } from "../../../Model/DefaultApi/RequestModel";

export interface UserCreateRequest extends RequestModel {
  fullname: string;
  username: string;
  amount: number;
  email: string;
}

export type AuthModelData = {
  photos?: boolean;
  role?: "ROLE_USER" | "ROLE_ADMIN";
} & Omit<UserCreateRequest, "amount" | "step" | "status" | "email">;

export type AuthRespondeDataModel = {
  message: string;
  expiresIn: number;
  role: "ROLE_USER" | "ROLE_ADMIN";
  accessToken: string;
} & AuthModelData;
