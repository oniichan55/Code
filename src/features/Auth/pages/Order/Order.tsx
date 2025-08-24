import { useEffect } from "react";

import { useHCredConsultProposal } from "@/features/Auth/hook/useHCredConsultProposal";
import { useHCredConsultProposalAdmin } from "@/features/Auth/hook/useHCredConsultProposalAdmin";
import { useAuth } from "@/provider/AuthProvider";

import { AuthContainer } from "../../components/AuthContainer/AuthContainer";
import { CardsOperations } from "../../components/CardsOperations";

export default function Order() {
  const { user } = useAuth();
  const { mutateHCredConsultProposal, isLoadingHCredConsultProposal, dataHCredConsultProposal } =
    useHCredConsultProposal();
  const { mutateHCredConsultProposalAdmin, isLoadingHCredConsultProposalAdmin, dataHCredConsultProposalAdmin } =
    useHCredConsultProposalAdmin();

  useEffect(() => {
    if (isLoadingHCredConsultProposal || isLoadingHCredConsultProposalAdmin) return;

    if (user?.role === "ROLE_USER" && dataHCredConsultProposal?.data === undefined) {
      mutateHCredConsultProposal();
    } else if (user?.role === "ROLE_ADMIN" && dataHCredConsultProposalAdmin?.data === undefined) {
      mutateHCredConsultProposalAdmin();
    }
  }, []);

  return (
    <AuthContainer>
      <div className="w-full h-full p-3 sm:p-4 md:p-6 bg-background text-foreground">
        <header className="w-full flex items-center justify-start mb-3 sm:mb-4 md:mb-6">
          <h2 className="text-base sm:text-lg md:text-2xl font-bold text-foreground">Seus Empréstimos</h2>
        </header>

        {dataHCredConsultProposal?.data || dataHCredConsultProposalAdmin?.data ? (
          <div className="flex flex-col gap-2 sm:gap-3 md:gap-4">
            {user?.role === "ROLE_USER" &&
              dataHCredConsultProposal?.data?.map((payment) => (
                <CardsOperations.Root id={payment.idProposta} key={payment.idProposta}>
                  {/* Desktop Layout */}
                  <div className="hidden md:flex items-center justify-between w-full gap-4 lg:gap-6">
                    <div className="flex items-start gap-3 w-1/4 min-w-[200px]">
                      <CardsOperations.Status status={payment.estatus} className="mt-1" />

                      <div className="flex flex-col">
                        <CardsOperations.Text
                          textTitle="ID Proposta"
                          textValue={payment.idProposta}
                          className="text-foreground text-sm md:text-base"
                          classNameValue="text-sm md:text-base"
                        />
                        <CardsOperations.Text
                          textTitle="Data"
                          textValue={payment.dataProposta}
                          className="text-xs md:text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-8 w-2/4">
                      <div className="flex flex-col items-start">
                        <CardsOperations.Text
                          textTitle="Valor Solicitado"
                          textValue={`R$ ${payment.amount}`}
                          className="text-foreground text-sm md:text-base font-medium"
                        />
                        <CardsOperations.Text
                          textTitle="Valor Parcela"
                          textValue={`R$ ${(payment.amount / payment.installment).toFixed(2)}`}
                          className="text-muted-foreground text-xs md:text-sm"
                        />
                      </div>

                      <div className="flex flex-col items-start">
                        <CardsOperations.Text
                          textTitle="Parcelas"
                          textValue={payment.installment}
                          className="text-foreground text-sm md:text-base font-medium"
                        />
                        <CardsOperations.Text
                          textTitle="Prazo"
                          textValue={`${payment.installment} meses`}
                          className="text-muted-foreground text-xs md:text-sm"
                        />
                      </div>
                    </div>

                    <div className="w-1/4 flex justify-end">
                      <CardsOperations.Status
                        status={payment.estatus}
                        textVisible
                        className="w-fit rounded-full px-3 py-1 text-center text-xs md:text-sm"
                      />
                    </div>
                  </div>

                  {/* Tablet/Mobile Layout */}
                  <div className="md:hidden flex flex-col gap-2 sm:gap-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <CardsOperations.Status status={payment.estatus} className="mt-0.5" />
                        <div>
                          <CardsOperations.Text
                            textTitle="ID"
                            textValue={payment.idProposta}
                            className="text-foreground text-sm sm:text-base"
                          />
                          <CardsOperations.Text
                            textTitle="Data"
                            textValue={payment.dataProposta}
                            className="text-xs sm:text-sm"
                          />
                        </div>
                      </div>

                      <CardsOperations.Status
                        status={payment.estatus}
                        textVisible
                        className="w-fit rounded-full px-2 sm:px-3 py-0.5 text-center text-xs sm:text-sm"
                      />
                    </div>

                    <div className="flex justify-between">
                      <div className="flex flex-col">
                        <CardsOperations.Text
                          textTitle="Valor"
                          textValue={`R$ ${payment.amount}`}
                          className="text-foreground text-sm sm:text-base font-medium"
                        />
                        <CardsOperations.Text
                          textTitle="Parcela"
                          textValue={`R$ ${(payment.amount / payment.installment).toFixed(2)}`}
                          className="text-muted-foreground text-xs sm:text-sm"
                        />
                      </div>

                      <div className="flex flex-col items-end">
                        <CardsOperations.Text
                          textTitle="Parcelas"
                          textValue={`${payment.installment}x`}
                          className="text-foreground text-sm sm:text-base font-medium"
                        />
                        <CardsOperations.Text
                          textTitle="Prazo"
                          textValue={`${payment.installment} meses`}
                          className="text-muted-foreground text-xs sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </CardsOperations.Root>
              ))}

            {user?.role === "ROLE_ADMIN" &&
              dataHCredConsultProposalAdmin?.data
                ?.filter((payment) => payment.hcredStatus?.idProposta) // Filtrar apenas com dados válidos
                ?.map((payment) => (
                  <CardsOperations.Root
                    id={payment.hcredStatus?.idProposta || "N/A"}
                    key={payment.hcredStatus?.idProposta || "N/A"}
                  >
                    {/* Desktop Layout */}
                    <div className="hidden lg:flex items-center justify-between w-full gap-4 xl:gap-6">
                      <div className="w-48 flex items-start gap-3">
                        <CardsOperations.Status status={payment.hcredStatus?.estatus || "PENDING"} className="mt-1" />

                        <div className="flex flex-col">
                          <CardsOperations.Text
                            textTitle="ID"
                            textValue={payment.hcredStatus?.idProposta || "N/A"}
                            className="text-foreground text-sm xl:text-base font-medium"
                          />
                          <CardsOperations.Status
                            status={payment.hcredStatus?.estatus || "PENDING"}
                            textVisible
                            className="w-fit rounded-full px-3 py-0.5 text-center text-xs xl:text-sm"
                          />
                        </div>
                      </div>

                      <div className="w-40 flex flex-col">
                        <CardsOperations.Amount amount={payment.amount} className="text-sm xl:text-base" />
                        <CardsOperations.Text
                          textTitle="Data"
                          textValue={payment.hcredStatus?.dataProposta || "N/A"}
                          className="text-xs xl:text-sm"
                        />
                      </div>

                      <div className="w-56 flex flex-col">
                        <CardsOperations.Text
                          textTitle="Usuário"
                          textValue={payment.userName}
                          className="text-foreground text-sm xl:text-base font-medium"
                        />
                        <CardsOperations.Text
                          textTitle="ID Usuário"
                          textValue={payment.userId}
                          className="text-xs xl:text-sm"
                        />
                      </div>

                      <div className="w-72 flex flex-col">
                        <CardsOperations.Text
                          textTitle="Email"
                          textValue={payment.userEmail}
                          className="text-foreground text-sm xl:text-base font-medium truncate"
                        />
                        <CardsOperations.Text
                          textTitle="ID Proposta"
                          textValue={payment.hcredStatus?.idProposta || "N/A"}
                          className="text-xs xl:text-sm"
                        />
                      </div>

                      <div className="w-44 flex flex-col">
                        <CardsOperations.Text
                          textTitle="Parcelas"
                          textValue={payment.installment}
                          className="text-foreground text-sm xl:text-base font-medium"
                        />
                        <CardsOperations.Text
                          textTitle="Criado em"
                          textValue={payment.hcredStatus?.dataProposta || "N/A"}
                          className="text-xs xl:text-sm"
                        />
                      </div>
                    </div>

                    {/* Tablet Layout */}
                    <div className="w-full hidden md:flex lg:hidden items-star gap-8">
                      <div className="md:w-64 flex justify-between items-start">
                        <div className="flex items-start gap-3">
                          <CardsOperations.Status status={payment.hcredStatus?.estatus || "PENDING"} />
                          <div>
                            <CardsOperations.Text
                              textTitle="ID"
                              textValue={payment.hcredStatus?.idProposta || "N/A"}
                              className="text-foreground text-sm font-medium"
                            />
                            <CardsOperations.Text
                              textTitle="Usuário"
                              textValue={payment.userName}
                              className="text-foreground text-sm"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="md:w-28">
                        <CardsOperations.Amount amount={payment.amount} className="text-sm" />
                      </div>

                      <div className="w-52 flex flex-col">
                        <CardsOperations.Text
                          textTitle="Email"
                          textValue={payment.userEmail}
                          className="text-foreground text-sm truncate max-w-[180px]"
                        />
                        <CardsOperations.Text
                          textTitle="Parcelas"
                          textValue={payment.installment}
                          className="text-foreground text-sm"
                        />
                      </div>

                      <div className="w-32 flex flex-col">
                        <CardsOperations.Text
                          textTitle="Data"
                          textValue={payment.hcredStatus?.dataProposta || "N/A"}
                          className="text-foreground text-sm"
                        />
                        <CardsOperations.Status
                          status={payment.hcredStatus?.estatus || "PENDING"}
                          textVisible
                          className="w-fit rounded-full px-3 py-0.5 text-center text-xs mt-1"
                        />
                      </div>
                    </div>

                    {/* Mobile Layout */}
                    <div className="w-full md:hidden flex flex-col gap-2 sm:gap-3">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <CardsOperations.Status status={payment.hcredStatus?.estatus || "PENDING"} />
                        <div className="flex-1">
                          <CardsOperations.Text
                            textTitle="ID"
                            textValue={payment.hcredStatus?.idProposta || "N/A"}
                            className="text-foreground text-sm sm:text-base font-medium"
                          />
                          <CardsOperations.Text
                            textTitle="Usuário"
                            textValue={payment.userName}
                            className="text-foreground text-xs sm:text-sm"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <div>
                          <CardsOperations.Amount
                            amount={payment.amount}
                            className="text-foreground text-sm sm:text-base"
                          />
                          <CardsOperations.Text
                            textTitle="Parcelas"
                            textValue={payment.installment}
                            className="text-foreground text-xs sm:text-sm"
                          />
                        </div>
                        <div className="text-right">
                          <CardsOperations.Text
                            textTitle="Data"
                            textValue={payment.hcredStatus?.dataProposta || "N/A"}
                            className="text-foreground text-xs sm:text-sm"
                          />
                          <CardsOperations.Text
                            textTitle="ID Usuário"
                            textValue={payment.userId}
                            className="text-muted-foreground text-xs"
                          />
                        </div>
                      </div>

                      <div className="w-full">
                        <CardsOperations.Status
                          status={payment.hcredStatus?.estatus || "PENDING"}
                          textVisible
                          className="w-full rounded-full px-3 py-0.5 text-center text-xs sm:text-sm"
                        />
                      </div>
                    </div>
                  </CardsOperations.Root>
                ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm sm:text-base">Nenhum empréstimo encontrado.</p>
        )}
      </div>
    </AuthContainer>
  );
}
