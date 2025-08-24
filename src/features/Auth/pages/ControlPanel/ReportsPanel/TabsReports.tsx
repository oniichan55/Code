import { Loader2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReportRegistrationStepResponse } from "@/features/Auth/api/report-registration-step";
import { ResponseModel } from "@/Model/DefaultApi/ResponseModel";

// 1. Importar o novo componente de gráfico de barras e sua tipagem.
import { QuickStatsPieChart } from "./QuickStatsPieChart";
import { RegistrationStepBarChart } from "./RegistrationStepBarChart";

// Definindo um tipo para as props de quickStats para maior clareza.
interface QuickStat {
  title: string;
  value: number | undefined;
  icon?: React.ReactNode;
}

// 2. Atualizar a interface de props para receber os dados do funil.
interface TabsReportsProps {
  quickStats: QuickStat[];
  isOverallLoading: boolean;
  dataGetReportRegistrationStep: ResponseModel<ReportRegistrationStepResponse[]> | undefined; // Dados do novo gráfico.
  isLoadingReportRegistrationStep: boolean; // Estado de loading específico.
}

export function TabsReports({
  quickStats,
  isOverallLoading,
  dataGetReportRegistrationStep,
  isLoadingReportRegistrationStep,
}: TabsReportsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Relatórios Detalhados</h3>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 bg-background border border-border">
          <TabsTrigger
            value="overview"
            className="text-xs sm:text-sm text-muted-foreground data-[state=active]:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Visão Geral
          </TabsTrigger>
          <TabsTrigger
            value="users"
            className="text-xs sm:text-sm text-muted-foreground data-[state=active]:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Funil de Cadastro
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2 bg-card/50 border-border">
              <CardContent className="px-4 h-64">
                <QuickStatsPieChart stats={quickStats} isLoading={isOverallLoading} />
              </CardContent>
            </Card>
            <Card className="lg:col-span-1 hidden lg:block bg-card/50 border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Outro Relatório</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Este espaço pode ser usado para informações adicionais.</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* --- INÍCIO DA MUDANÇA --- */}
        <TabsContent value="users">
          {/* 3. Renderizar o novo gráfico de barras dentro de um Card para manter a consistência visual. */}
          <Card className="h-full bg-card/50 border-border">
            <CardContent className="px-4 h-64">
              {isLoadingReportRegistrationStep && dataGetReportRegistrationStep?.data ? (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              ) : (
                <RegistrationStepBarChart
                  data={dataGetReportRegistrationStep?.data ?? []}
                  isLoading={isLoadingReportRegistrationStep}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
        {/* --- FIM DA MUDANÇA --- */}
      </Tabs>
    </div>
  );
}
