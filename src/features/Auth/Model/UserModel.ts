export interface UserModel {
  id: number;
  fullname: string;
  cpf: string;
  rg: string;
  email: string;
  phone: string;
  status: boolean;
  password?: string;
  createdAt: string;
  updatedAt: string;
  dateBirth: string;
}
