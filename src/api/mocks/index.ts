import { setupWorker } from "msw/browser";

import { getAdminPropostasMock, getControlPanelMock, getDashboardMock } from "./admin-propostas-mock";
import {
  getBillPaymentByIdMock,
  getBillPaymentStatsMock,
  getMyBillPaymentsByStatusMock,
  getMyBillPaymentsMock,
  markInstallmentAsPaidMock,
  processBillPaymentMock,
} from "./bill-payment-mock";
import { addCardMock, deleteCardMock, getCardsByUserIdMock, getCardsMock } from "./cards-mock";
import { getAbandonedCartMock } from "./get-abandoned-cart";
import { getAllAbandonedCartMock } from "./get-all-abandoned-cart-mock";
import { getAllLogsHandler } from "./get-all-logs-mock";
import { getAllListUsers } from "./get-list-all-users";
import { getRegistrationStepMock } from "./get-registration-step-mock";
import { hcredConsultProposalAdminMock } from "./hcred-consult-proposal-admin-mock";
import { hcredConsultProposalMock } from "./hcred-consult-proposal-mock";
import { hcredProposalMock } from "./hcred-proposal-mock";
import { loginMock } from "./login-mock";
import { logoutMock } from "./logout-mock";
import { registerMock } from "./register-mock";
import { registrationCompleteMock } from "./registration-complete-mock";
import { resetPasswordAuthMock } from "./reset-password-auth-mock";
import { resetPasswordMock } from "./reset-password-mock";
import { sendEmailResetPasswordMock } from "./send-email-reset-password-mock";
import { simulateHcredMock } from "./simulate-hcred-mock";
import { updateLoginMock, updateLoginMockWithName } from "./update-login-mock";
import { verifyRegistrationMock } from "./verify-registration-mock";

export async function enableMSW() {
  if (
    import.meta.env.MODE !== "test" &&
    import.meta.env.MODE !== "localdev" &&
    import.meta.env.MODE !== "development"
  ) {
    return;
  }

  console.log("🔧 MSW está sendo inicializado no modo:", import.meta.env.MODE);
  console.log("🔗 VITE_API_URL:", import.meta.env.VITE_API_URL);

  const worker = setupWorker(
    // Autenticação
    loginMock,
    logoutMock,

    // Registro
    getRegistrationStepMock,
    verifyRegistrationMock,
    registerMock,
    registrationCompleteMock,

    // Perfil/Usuário
    updateLoginMock,
    updateLoginMockWithName,

    // HCred
    simulateHcredMock,
    hcredConsultProposalMock,
    hcredProposalMock,
    hcredConsultProposalAdminMock,

    // Reset de senha
    sendEmailResetPasswordMock,
    resetPasswordMock,
    resetPasswordAuthMock,

    // Carrinho abandonado
    getAbandonedCartMock,
    getAllAbandonedCartMock,

    // Admin
    getAllListUsers,
    getAllLogsHandler,
    getAdminPropostasMock,
    getControlPanelMock,
    getDashboardMock,

    // Cartões
    getCardsMock,
    getCardsByUserIdMock,
    addCardMock,
    deleteCardMock,

    // Pagamento de boletos
    processBillPaymentMock,
    getMyBillPaymentsMock,
    getMyBillPaymentsByStatusMock,
    getBillPaymentByIdMock,
    getBillPaymentStatsMock,
    markInstallmentAsPaidMock,
  );

  console.log("🚀 MSW Worker criado com", worker.listHandlers().length, "handlers");
  await worker.start();
  console.log("✅ MSW Worker iniciado com sucesso!");
}
