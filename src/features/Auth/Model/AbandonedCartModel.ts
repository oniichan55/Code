export interface AbandonedCartModel {
  id: number;
  fullname: string;
  email: string;
  amount: number;
  status: string;
  step?: number;
  proposalId?: number;
  createdAt: string;
  updatedAt: string;
}
