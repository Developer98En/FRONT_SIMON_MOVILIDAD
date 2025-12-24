import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function Charts({ data }) {
  if (!data || data.length === 0) {
    return <p>No hay datos de telemetría</p>;
  }

  const labels = data.map(d =>
    new Date(d.timestamp).toLocaleTimeString()
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "Velocidad (km/h)",
        data: data.map(d => d.speed),
        borderColor: "#2563eb",
        tension: 0.4
      },
      {
        label: "Combustible (%)",
        data: data.map(d => d.fuelLevel),
        borderColor: "#dc2626",
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return <Line data={chartData} options={options} />;
}
