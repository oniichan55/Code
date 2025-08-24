import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";

import { useTheme } from "@/provider/ThemeProvider";

// É crucial registrar os elementos que o Chart.js usará.
// Isso evita que toda a biblioteca seja empacotada, otimizando o bundle final (tree-shaking).
ChartJS.register(ArcElement, Tooltip, Legend);

// Tipagem para as props do nosso componente.
// Usar uma interface clara melhora a manutenibilidade e a colaboração.
interface QuickStat {
  title: string;
  value: number | undefined;
  icon?: React.ReactNode; // O ícone é opcional aqui, pois não o usamos no gráfico.
}

interface QuickStatsPieChartProps {
  stats: QuickStat[];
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
 * Componente de Gráfico de Pizza para exibir estatísticas rápidas.
 * Ele recebe os dados e um estado de carregamento para exibir um feedback visual adequado.
 */
export function QuickStatsPieChart({ stats, isLoading }: QuickStatsPieChartProps) {
  const { theme } = useTheme();
  const [chartKey, setChartKey] = useState(0);

  // Força re-renderização quando o tema muda
  useEffect(() => {
    setChartKey((prev) => prev + 1);
  }, [theme]);

  // Se os dados ainda estiverem carregando, exibimos uma mensagem.
  // Isso melhora a UX, informando ao usuário o que está acontecendo.
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">Carregando dados do gráfico...</div>
    );
  }

  const backgroundColors = [
    getCssVar("--color-chart-blue", "#3b82f6"),
    getCssVar("--color-chart-green", "#10b981"),
    getCssVar("--color-chart-purple", "#8b5cf6"),
    getCssVar("--color-chart-orange", "#f59e0b"),
  ];
  const borderColors = [
    getCssVar("--color-chart-blue-border", "#2563eb"),
    getCssVar("--color-chart-green-border", "#059669"),
    getCssVar("--color-chart-purple-border", "#7c3aed"),
    getCssVar("--color-chart-orange-border", "#d97706"),
  ];

  // Preparamos os dados para o formato que o Chart.js espera.
  const chartData = {
    labels: stats.map((stat) => stat.title),
    datasets: [
      {
        label: "Quantidade",
        data: stats.map((stat) => stat.value ?? 0), // Usamos '?? 0' para garantir que valores nulos não quebrem o gráfico.
        backgroundColor: backgroundColors,
        borderColor: borderColors,
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Permite que o gráfico se ajuste melhor ao container.
    plugins: {
      legend: {
        position: "bottom" as const, // Posiciona a legenda no topo.
        labels: {
          color: getCssVar("--color-chart-text-primary", getCssVar("--color-foreground", "#1f2937")),
          font: {
            size: 12,
            weight: "normal" as const,
          },
          usePointStyle: true,
          pointStyle: "circle",
          padding: 15,
        },
      },
      title: {
        display: true,
        text: "Distribuição de Métricas Principais",
        position: "top" as const,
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
  };

  return <Pie key={`pie-chart-${chartKey}`} data={chartData} options={options} />;
}
