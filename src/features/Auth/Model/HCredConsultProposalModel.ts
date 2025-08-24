export interface HCredConsultProposalModel {
  estatus: string;
  dataProposta: string;
  idProposta: string;
  amount: number | typeof Infinity;
  installment: number;
  type: "user";
}

export interface HCredConsultProposalAdminModel {
  lastUpdated: string;
  amount: number | typeof Infinity;
  createdDate: string;
  statusConsulta: string;
  installment: number;
  registrationId: number;
  hcredStatus: Pick<HCredConsultProposalModel, "estatus" | "dataProposta" | "idProposta">;
  userEmail: string;
  userName: string;
  userId: number;
  proposalId: number;
  type: "admin";
}
