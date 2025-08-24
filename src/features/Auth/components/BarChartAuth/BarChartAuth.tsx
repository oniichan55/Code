import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from "chart.js";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

import { useTheme } from "@/provider/ThemeProvider";

// Registrar componentes do Chart.js
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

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

// Seus dados
const monthlyData = [
  { name: "Jan", value: 1200 },
  { name: "Fev", value: 1800 },
  { name: "Mar", value: 1500 },
  { name: "Abr", value: 2200 },
  { name: "Mai", value: 1900 },
  { name: "Jun", value: 2500 },
];

export default function BarChartAuth() {
  const { theme } = useTheme();
  const [chartKey, setChartKey] = useState(0);

  // Força re-renderização quando o tema muda
  useEffect(() => {
    setChartKey((prev) => prev + 1);
  }, [theme]);

  // Dados formatados para Chart.js
  const barChartData = {
    labels: monthlyData.map((item) => item.name),
    datasets: [
      {
        label: "Valor",
        data: monthlyData.map((item) => item.value),
        backgroundColor: getCssVar("--color-chart-blue", "rgba(59, 130, 246, 0.8)"),
        borderColor: getCssVar("--color-chart-blue-border", "rgba(59, 130, 246, 1)"),
        borderWidth: 1,
        borderRadius: 6,
        hoverBackgroundColor: getCssVar("--color-chart-blue-border", "rgba(59, 130, 246, 1)"),
      },
    ],
  };

  // Opções do gráfico
  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: getCssVar("--color-card", "rgba(0, 0, 0, 0.8)"),
        titleColor: getCssVar("--color-card-foreground", "#ffffff"),
        bodyColor: getCssVar("--color-card-foreground", "#ffffff"),
        borderColor: getCssVar("--color-chart-blue", "rgba(59, 130, 246, 0.5)"),
        borderWidth: 1,
        callbacks: {
          label: function (context: any) {
            return `R$ ${context.raw}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: getCssVar("--color-chart-text-secondary", getCssVar("--color-muted-foreground", "#6b7280")),
          font: {
            size: 12,
          },
        },
        grid: { display: false },
      },
      y: {
        ticks: {
          color: getCssVar("--color-chart-text-secondary", getCssVar("--color-muted-foreground", "#6b7280")),
          font: {
            size: 12,
          },
        },
        grid: {
          color: getCssVar("--color-border", "rgba(156, 163, 175, 0.2)"),
          borderDash: [2, 4],
          drawBorder: false,
        },
      },
    },
  };

  return (
    <div className="h-80 w-full">
      <Bar key={`bar-chart-auth-${chartKey}`} data={barChartData} options={barChartOptions} className="h-full w-full" />
    </div>
  );
}
