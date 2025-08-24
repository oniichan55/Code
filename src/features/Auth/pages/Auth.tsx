import { ArrowUpRight, Clock, DollarSign, FileText, NotebookText } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo } from "react";
import { Link } from "react-router";

import { Loading } from "@/components/Loading/Loading";
import { AuthContainer } from "@/features/Auth/components/AuthContainer/AuthContainer";
import { CardAuth, CardAuthProps } from "@/features/Auth/components/CardsAuth/CardAuth";
import { CardsOperations } from "@/features/Auth/components/CardsOperations";
import { useHCredConsultProposal } from "@/features/Auth/hook/useHCredConsultProposal";
import { useHCredConsultProposalAdmin } from "@/features/Auth/hook/useHCredConsultProposalAdmin";
import { formatCurrency } from "@/lib/formats";
import { filterProposalsInCurrentMonth, getLatestOperationDate } from "@/lib/utils";
import { useAuth } from "@/provider/AuthProvider";

const BarChartAuthLazy = lazy(() => import("@/features/Auth/components/BarChartAuth/BarChartAuth"));

export default function Auth() {
  const { user } = useAuth();
  const { mutateHCredConsultProposal, isLoadingHCredConsultProposal, dataHCredConsultProposal } =
    useHCredConsultProposal();
  const { mutateHCredConsultProposalAdmin, isLoadingHCredConsultProposalAdmin, dataHCredConsultProposalAdmin } =
    useHCredConsultProposalAdmin();
  const cards: CardAuthProps[] = useMemo(
    () => [
      {
        title: "Total em operações",
        icon: <DollarSign size={16} />,
        value:
          user?.role === "ROLE_USER"
            ? formatCurrency(dataHCredConsultProposal?.data?.reduce((acc, curr) => acc + curr.amount, 0) || 0)
            : formatCurrency(dataHCredConsultProposalAdmin?.data?.reduce((acc, curr) => acc + curr.amount, 0) || 0),
        percentage: 12,
        color: "cyan",
        className: "border-cyan-900/30 hover:shadow-cyan-900/10",
      },
      {
        title: "Total de propostas",
        icon: <FileText size={16} />,
        value:
          user?.role === "ROLE_USER"
            ? dataHCredConsultProposal?.data?.length
            : dataHCredConsultProposalAdmin?.data?.length,
        percentage: 12,
        color: "purple",
        className: "border-purple-900/30 hover:shadow-purple-900/10",
      },
      {
        title: "Operações Por Mês",
        icon: <NotebookText size={16} />,
        value:
          user?.role === "ROLE_USER"
            ? (dataHCredConsultProposal?.data?.filter((proposal) => filterProposalsInCurrentMonth(proposal, false))
                ?.length ?? 0)
            : (dataHCredConsultProposalAdmin?.data?.filter((proposal) => filterProposalsInCurrentMonth(proposal, true))
                ?.length ?? 0),
        percentage: 12,
        color: "emerald",
        className: "border-emerald-900/30 hover:shadow-emerald-900/10",
      },
      {
        title: "Última Operação",
        icon: <Clock size={16} />,
        value:
          user?.role === "ROLE_USER"
            ? getLatestOperationDate(dataHCredConsultProposal?.data, false)
            : getLatestOperationDate(dataHCredConsultProposalAdmin?.data, true),
        percentage: 12,
        color: "rose",
        className: "border-rose-900/30 hover:shadow-rose-900/10",
      },
    ],
    [dataHCredConsultProposal, dataHCredConsultProposalAdmin],
  );

  useEffect(() => {
    if (isLoadingHCredConsultProposal || isLoadingHCredConsultProposalAdmin) return;

    if (user?.role === "ROLE_USER") {
      mutateHCredConsultProposal();
    } else if (user?.role === "ROLE_ADMIN") {
      mutateHCredConsultProposalAdmin();
    }
  }, []);

  return (
    <AuthContainer>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <h1 className="text-2xl font-bold text-foreground block md:hidden">Painel financeiro</h1>

        {cards.map((card) => (
          <CardAuth key={card.title} {...card} />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Pagamentos por mês</h2>
            <div className="flex items-center text-sm text-emerald-400">
              <ArrowUpRight size={16} className="mr-1" />
              <span>12% aumento</span>
            </div>
          </div>
          <Suspense fallback={<Loading />}>
            <BarChartAuthLazy />
          </Suspense>
        </div>

        <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-6 text-foreground">Últimos Operações</h2>
          <div className="space-y-4">
            {user?.role === "ROLE_USER" &&
              dataHCredConsultProposal?.data &&
              dataHCredConsultProposal?.data
                .filter((_, index) => index < 4)
                .map((payment) => (
                  <CardsOperations.Root id={payment.idProposta} key={payment.idProposta}>
                    <div className="flex items-start gap-3">
                      <CardsOperations.Status status={payment.estatus} />

                      <div className="flex flex-col">
                        <CardsOperations.Text
                          textTitle=""
                          textValue={payment.dataProposta}
                          className="font-medium text-base text-foreground"
                        />
                        <CardsOperations.Text textTitle="Parcela" textValue={payment.installment} />
                      </div>
                    </div>

                    <div className="flex flex-col text-end">
                      <CardsOperations.Amount amount={payment.amount} className="text-base" />
                      <CardsOperations.Status
                        status={payment.estatus}
                        textVisible
                        className="w-full rounded-full px-3 py-0.5 text-center"
                        classNameText="text-xs"
                      />
                    </div>
                  </CardsOperations.Root>
                ))}
            {user?.role === "ROLE_ADMIN" &&
              dataHCredConsultProposalAdmin?.data &&
              dataHCredConsultProposalAdmin?.data
                .filter((_, index) => index < 4)
                .filter((payment) => payment.hcredStatus?.idProposta) // Filtrar apenas com dados válidos
                .map((payment) => (
                  <CardsOperations.Root
                    id={payment.hcredStatus?.idProposta || "N/A"}
                    key={payment.hcredStatus?.idProposta || "N/A"}
                  >
                    <div className="flex items-start gap-3">
                      <CardsOperations.Status status={payment.hcredStatus?.estatus || "PENDING"} />

                      <div className="flex flex-col">
                        <CardsOperations.Text
                          textTitle=""
                          textValue={payment.hcredStatus?.dataProposta || "N/A"}
                          className="text-foreground font-medium"
                        />
                        <CardsOperations.Text textTitle="Parcela" textValue={payment.installment} />
                      </div>
                    </div>

                    <div className="flex flex-col text-end">
                      <CardsOperations.Amount amount={payment.amount} className="text-base" />
                      <CardsOperations.Status
                        status={payment.hcredStatus?.estatus || "PENDING"}
                        textVisible
                        className="w-full rounded-full px-3 py-0.5 text-center"
                      />
                    </div>
                  </CardsOperations.Root>
                ))}
          </div>

          <button
            className="w-full mt-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors cursor-pointer"
            type="button"
          >
            <Link to="/auth/order">Ver todos os pagamentos</Link>
          </button>
        </div>
      </div>
    </AuthContainer>
  );
}
