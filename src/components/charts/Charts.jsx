import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Filler,
  Tooltip,
  Legend,
);

const sharedOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: "#64748b",
      },
    },
  },
  scales: {
    x: {
      ticks: { color: "#64748b" },
      grid: { color: "rgba(148,163,184,0.15)" },
    },
    y: {
      ticks: { color: "#64748b" },
      grid: { color: "rgba(148,163,184,0.15)" },
    },
  },
};

export const SpendingLineChart = ({ labels, values }) => (
  <div className="h-full">
    <Line
      data={{
        labels,
        datasets: [
          {
            label: "Spending",
            data: values,
            borderColor: "#2563eb",
            backgroundColor: "rgba(37,99,235,0.16)",
            tension: 0.32,
            fill: true,
          },
        ],
      }}
      options={sharedOptions}
    />
  </div>
);

export const CategoryDoughnutChart = ({ labels, values }) => (
  <div className="h-full">
    <Doughnut
      data={{
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: ["#2563eb", "#0ea5e9", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6"],
            borderWidth: 0,
          },
        ],
      }}
      options={{ ...sharedOptions, scales: undefined }}
    />
  </div>
);

export const WeeklyBarChart = ({ labels, values }) => (
  <div className="h-full">
    <Bar
      data={{
        labels,
        datasets: [
          {
            label: "Weekly",
            data: values,
            backgroundColor: "rgba(59, 130, 246, 0.85)",
            borderRadius: 8,
          },
        ],
      }}
      options={sharedOptions}
    />
  </div>
);
