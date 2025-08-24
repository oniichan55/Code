import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from "chart.js";
import dayjs from "dayjs";
import { Activity, BarChart3, RefreshCw, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import PaginationComponent from "@/components/PaginationComponent/PaginationComponent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetAllLogs } from "@/features/Auth/hook/useGetAllLogs";

// Registrar elementos do Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function LogsPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(() => {
    const pageParam = searchParams.get("page");
    return pageParam ? parseInt(pageParam, 10) : 1;
  });
  const pageSize = 10;
  const { dataLogs, isLoadingLogs, isErrorLogs, refetchLogs } = useGetAllLogs({
    enabled: true,
    page: currentPage - 1,
    size: pageSize,
  });

  const getEventTypeColor = (eventType: string) => {
    switch (eventType.toLowerCase()) {
      case "login":
        return "bg-green-500 text-white";
      case "logout":
        return "bg-red-500 text-white";
      case "register":
        return "bg-blue-500 text-white";
      case "error":
        return "bg-orange-500 text-white";
      case "click":
        return "bg-purple-500 text-white";
      case "submit":
        return "bg-indigo-500 text-white";
      case "view":
        return "bg-teal-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getEventTypeLabel = (eventType: string) => {
    switch (eventType.toLowerCase()) {
      case "login":
        return "Login";
      case "logout":
        return "Logout";
      case "register":
        return "Registro";
      case "error":
        return "Erro";
      case "click":
        return "Clique";
      case "submit":
        return "Envio";
      case "view":
        return "Visualização";
      default:
        return eventType;
    }
  };

  // Calcular estatísticas dos eventos
  const eventStats = useMemo(() => {
    if (!dataLogs?.data.content) return [];

    const eventCounts: { [key: string]: number } = {};

    dataLogs.data.content.forEach((log) => {
      const eventType = log.eventType.toLowerCase();
      eventCounts[eventType] = (eventCounts[eventType] || 0) + 1;
    });

    return Object.entries(eventCounts).map(([eventType, count]) => ({
      eventType,
      count,
      label: getEventTypeLabel(eventType),
      color: getEventTypeColor(eventType),
    }));
  }, [dataLogs?.data.content]);

  // Sincronizar com URL search params
  useEffect(() => {
    const pageParam = searchParams.get("page");
    const pageFromUrl = pageParam ? parseInt(pageParam, 10) : 1;

    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl);
    }
  }, [searchParams]);

  // Atualizar URL quando currentPage mudar
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const currentPageParam = params.get("page");
    const pageFromUrl = currentPageParam ? parseInt(currentPageParam, 10) : 1;

    if (pageFromUrl !== currentPage) {
      params.set("page", currentPage.toString());
      setSearchParams(params, { replace: true });
    }
  }, [currentPage, searchParams, setSearchParams]);

  const handleNextPage = () => {
    if (currentPage < (dataLogs?.data.totalPages || 1)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleClickIndex = (index: number) => {
    setCurrentPage(index);
  };

  return (
    <>
      <CardHeader className="flex flex-col gap-1 px-0">
        <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">Logs do Sistema</CardTitle>
        <CardDescription className="text-sm md:text-base text-muted-foreground">
          Visualize os logs de atividades do sistema
        </CardDescription>
      </CardHeader>

      <CardContent className="w-full border border-border rounded-lg flex flex-col gap-6 px-6 py-4 bg-card">
        <header className="flex items-center justify-between">
          <div className="w-full flex items-center gap-2">
            <Input type="text" placeholder="Pesquisar logs" className="!bg-background" />
            <Button variant="outline" size="icon">
              <Search />
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => refetchLogs()}
            disabled={isLoadingLogs}
            className="ml-2 !bg-background"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingLogs ? "animate-spin" : ""}`} />
          </Button>
        </header>

        <div className="w-full border border-border rounded-lg bg-card">
          <Table className="w-full">
            <TableHeader className="border-b border-border">
              <TableRow className="border-none hover:bg-muted/50">
                <TableHead className="h-12 px-4 md:px-6 text-foreground">ID</TableHead>
                <TableHead className="h-12 px-4 md:px-6 text-foreground">Tipo de Evento</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden md:table-cell text-foreground">Detalhes</TableHead>
                <TableHead className="h-12 px-4 md:px-6 hidden lg:table-cell text-foreground">Usuário/Sessão</TableHead>
                <TableHead className="h-12 px-4 md:px-6 text-foreground">Data/Hora</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoadingLogs ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-12 text-center px-4 md:px-6">
                    <Skeleton className="w-full h-full" />
                  </TableCell>
                </TableRow>
              ) : isErrorLogs ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-12 text-center px-4 md:px-6">
                    <div className="text-destructive">Erro ao carregar logs. Tente novamente.</div>
                  </TableCell>
                </TableRow>
              ) : dataLogs?.data.content && dataLogs.data.content.length > 0 ? (
                dataLogs.data.content.map((log) => (
                  <TableRow key={log.id} className="hover:bg-muted/50">
                    <TableCell className="h-12 px-4 md:px-6 gap-2">
                      <div className="flex items-center justify-start gap-2">
                        <Activity className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground font-medium font-mono text-xs">
                          {log.id.substring(0, 8)}...
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle">
                      <Badge className={`py-1 px-3 ${getEventTypeColor(log.eventType)}`}>
                        {getEventTypeLabel(log.eventType)}
                      </Badge>
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden md:table-cell text-foreground">
                      <div className="max-w-xs truncate" title={log.details}>
                        {log.details}
                      </div>
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle hidden lg:table-cell text-muted-foreground">
                      <div
                        className="max-w-xs truncate font-mono text-xs"
                        title={log.userId ? `User ID: ${log.userId}` : `Session ID: ${log.sessionId}`}
                      >
                        {log.userId ? (
                          <span className="text-blue-600">User #{log.userId}</span>
                        ) : (
                          <span className="text-gray-600">{log.sessionId.substring(0, 8)}...</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="h-12 px-4 md:px-6 py-4 align-middle text-muted-foreground">
                      {dayjs(log.eventTimestamp).format("DD/MM/YYYY HH:mm:ss")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-12 text-center px-4 md:px-6">
                    <div className="text-muted-foreground">Nenhum log encontrado.</div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {dataLogs?.data.totalItems && (
          <CardFooter>
            <PaginationComponent
              currentPage={currentPage}
              totalPages={dataLogs?.data.totalPages}
              onNextPage={handleNextPage}
              onPreviousPage={handlePreviousPage}
              onClickIndex={handleClickIndex}
            />
          </CardFooter>
        )}
      </CardContent>

      {/* Estatísticas de Eventos - Versão Tabela */}
      <div className="w-full border border-border rounded-lg bg-card p-6 mt-6">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Estatísticas de Eventos</h3>
        </div>

        {isLoadingLogs ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="h-24 rounded-lg bg-muted animate-pulse" />
            ))}
          </div>
        ) : eventStats.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {eventStats.map((stat) => (
              <div
                key={stat.eventType}
                className="relative overflow-hidden rounded-lg border border-border bg-background p-4 hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${stat.color}`}>
                    <span className="text-white font-bold text-lg">{stat.count}</span>
                  </div>
                  <h4 className="text-sm font-medium text-foreground mb-1">{stat.label}</h4>
                  <p className="text-xs text-muted-foreground">{stat.count === 1 ? "evento" : "eventos"}</p>
                </div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-muted-foreground mb-2">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum dado disponível para as estatísticas</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
