import { Activity, RefreshCw, Shield, UserCheck, Users } from "lucide-react";
import { useEffect, useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetAllAbandonedCart } from "@/features/Auth/hook/useGetAllAbandonedCart";
import { useGetListAllUsers } from "@/features/Auth/hook/useGetListAllUsers";
import { useGetReportRegistrationStep } from "@/features/Auth/hook/useGetReportRegistrationStep";
import { useHCredConsultProposalAdmin } from "@/features/Auth/hook/useHCredConsultProposalAdmin";

import { TabsReports } from "./TabsReports";

export default function ReportsPanel() {
  const { dataGetReportRegistrationStep, isLoadingGetReportRegistrationStep, refetchGetReportRegistrationStep } =
    useGetReportRegistrationStep();
  const { dataGetListAllUsers, isLoadingGetListAllUsers, refetchGetListAllUsers } = useGetListAllUsers({
    enabled: true,
    page: 0,
    size: 4,
  });
  const { dataGetAllAbandonedCart, isLoadingGetAllAbandonedCart, refetchGetAllAbandonedCart } = useGetAllAbandonedCart({
    enabled: true,
    page: 0,
    size: 4,
  });
  const { mutateHCredConsultProposalAdmin, isLoadingHCredConsultProposalAdmin, dataHCredConsultProposalAdmin } =
    useHCredConsultProposalAdmin();

  // Opcional, mas recomendado: centralizar o estado de carregamento.
  // Isso simplifica a lógica de UI para exibir spinners ou skeletons.
  const isOverallLoading =
    isLoadingGetListAllUsers || isLoadingGetAllAbandonedCart || isLoadingHCredConsultProposalAdmin;

  // Função para refazer todas as queries
  const handleRefreshAll = () => {
    refetchGetReportRegistrationStep();
    refetchGetListAllUsers();
    refetchGetAllAbandonedCart();
    mutateHCredConsultProposalAdmin();
  };

  // Chamada da mutação dentro de um useEffect.
  // A dependência 'dataHCredConsultProposalAdmin' garante que a chamada não será refeita desnecessariamente se o componente renderizar novamente.
  useEffect(() => {
    if (!dataHCredConsultProposalAdmin) {
      mutateHCredConsultProposalAdmin();
    }
  }, [dataHCredConsultProposalAdmin, mutateHCredConsultProposalAdmin]);

  // Memorizamos o array de estatísticas com `useMemo`.
  // O cálculo só será refeito se uma das dependências (os dados dos hooks) mudar.
  // Isso previne recálculos custosos em cada renderização.
  const quickStats = useMemo(() => {
    const totalUsers = dataGetListAllUsers?.data?.content.length ?? 0;
    const abandonedCarts = dataGetAllAbandonedCart?.data?.content.length ?? 0;
    const activeAccounts = dataGetListAllUsers?.data?.content.filter((user) => user.status).length ?? 0;
    const loans = dataHCredConsultProposalAdmin?.data?.length ?? 0;

    return [
      {
        title: "Total de usuários",
        value: totalUsers,
        icon: <Users className="h-5 w-5 text-blue-500" />,
      },
      {
        title: "Carrinhos abandonados",
        value: abandonedCarts,
        icon: <UserCheck className="h-5 w-5 text-green-500" />,
      },
      {
        title: "Contas ativas",
        value: activeAccounts,
        icon: <Shield className="h-5 w-5 text-purple-500" />,
      },
      {
        title: "Empréstimos",
        value: loans,
        icon: <Activity className="h-5 w-5 text-orange-500" />,
      },
    ];
  }, [dataGetListAllUsers, dataGetAllAbandonedCart, dataHCredConsultProposalAdmin]);

  return (
    <div className="space-y-4 pb-12 md:pb-0">
      <CardHeader className="flex flex-col gap-1 px-0">
        <div className="w-full flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">Análises e relatórios</CardTitle>
            <CardDescription className="text-sm md:text-base text-muted-foreground">
              Insights abrangentes e análises de sistemas
            </CardDescription>
          </div>
          <div className="flex items-center gap-3 pt-1 shrink-0">
            <Button
              variant="outline"
              size="icon"
              onClick={handleRefreshAll}
              disabled={isOverallLoading}
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isOverallLoading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
      </CardHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {quickStats.map((stat, i) => (
          <Card
            key={stat.title}
            className="animate-fade-in hover:bg-muted/50 bg-card/50 border-border"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <CardContent className="flex flex-col justify-center h-full px-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 sm:p-2 rounded-full bg-muted/50">{stat.icon}</div>
              </div>
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground truncate">{stat.title}</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">
                  {isOverallLoading ? "..." : (stat.value ?? 0)}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <TabsReports
        quickStats={quickStats}
        isOverallLoading={isOverallLoading}
        dataGetReportRegistrationStep={dataGetReportRegistrationStep}
        isLoadingReportRegistrationStep={isLoadingGetReportRegistrationStep}
      />
    </div>
  );
}
