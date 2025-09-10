"use client"; // if using Next.js 13+ app directory

import React, { useMemo } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import type { ChartOptions } from "chart.js";
import { Card } from "react-bootstrap";
import { STATUS_COLORS } from "../types/shipments";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface ShipmentStatusDataItem {
  status: string;
  count: number;
}

interface ShipmentStatusChartProps {
  type?: "bar" | "pie";
  data: ShipmentStatusDataItem[];
}

const ShipmentStatusChart: React.FC<ShipmentStatusChartProps> = ({ type = "bar", data }) => {
  const chartData = useMemo(() => {
    const labels = data.map(d => d.status);
    return {
      labels,
      datasets: [
        {
          label: "Shipments",
            data: data.map(d => d.count),
            backgroundColor: labels.map(l => (STATUS_COLORS as any)[l] || '#999'),
        }
      ]
    };
  }, [data]);

  const barOptions: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Shipment Status Distribution"
      }
    }
  };

  const pieOptions: ChartOptions<"pie"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Shipment Status Distribution"
      }
    }
  };

  return (
    <Card className="p-3">
      {type === "bar" ? (
        <Bar data={chartData} options={barOptions} />
      ) : (
        <Pie data={chartData} options={pieOptions} />
      )}
    </Card>
  );
};

export default ShipmentStatusChart;
