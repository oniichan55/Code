import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from "chart.js";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

import { ReportRegistrationStepResponse } from "@/features/Auth/api/report-registration-step";
import { useTheme } from "@/provider/ThemeProvider";

// 1. Importar e registrar todos os elementos necessários para um gráfico de barras.
// Isso garante a otimização do bundle (tree-shaking).
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Tipagem dos dados que esperamos receber da API.
export interface ReportRegistrationStep {
  step: number;
  user_count: number;
}

// Tipagem das props do nosso componente.
interface RegistrationStepBarChartProps {
  data: ReportRegistrationStepResponse[];
  isLoading: boolean;
}

function getCssVar(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  try {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  } catch (error) {
    console.warn(`Erro ao obter variável CSS ${name}:`, error);
    return fallback;
  }
}

/**
 * Componente de Gráfico de Barras para exibir o funil de cadastro de usuários.
 */
export function RegistrationStepBarChart({ data, isLoading }: RegistrationStepBarChartProps) {
  const { theme } = useTheme();
  const [chartKey, setChartKey] = useState(0);

  // Força re-renderização quando o tema muda
  useEffect(() => {
    setChartKey((prev) => prev + 1);
  }, [theme]);

  // Exibimos um feedback claro enquanto os dados estão sendo carregados.
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Carregando dados do funil de cadastro...
      </div>
    );
  }

  // Mapeamos os dados da API para o formato que o Chart.js espera.
  const chartData = {
    labels: data.map((item) => `Etapa ${item.step}`), // Ex: ["Etapa 1", "Etapa 2", ...]
    datasets: [
      {
        label: "Nº de Usuários",
        data: data.map((item) => item.user_count), // Ex: [150, 95, 45, ...]
        backgroundColor: getCssVar("--color-chart-blue", "#3b82f6"),
        borderColor: getCssVar("--color-chart-blue-border", "#2563eb"),
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Legenda é opcional aqui, pois só temos uma série de dados.
      },
      title: {
        display: true,
        text: "Usuários por Etapa de Cadastro",
        align: "start" as const,
        font: {
          size: 16,
          weight: "bold" as const,
        },
        padding: {
          bottom: 20,
        },
        color: getCssVar("--color-chart-text-primary", getCssVar("--color-foreground", "#1f2937")),
      },
    },
    scales: {
      x: {
        ticks: {
          color: getCssVar("--color-chart-text-secondary", getCssVar("--color-muted-foreground", "#6b7280")),
        },
        grid: {
          color: getCssVar("--color-border", "#e2e8f0"),
        },
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Quantidade de Usuários",
          color: getCssVar("--color-chart-text-primary", getCssVar("--color-foreground", "#1f2937")),
        },
        ticks: {
          color: getCssVar("--color-chart-text-secondary", getCssVar("--color-muted-foreground", "#6b7280")),
        },
        grid: {
          color: getCssVar("--color-border", "#e2e8f0"),
        },
      },
    },
  };

  return <Bar key={`bar-chart-${chartKey}`} options={options} data={chartData} />;
}
