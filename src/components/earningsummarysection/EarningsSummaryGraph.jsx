
import React from "react";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const EarningsSummaryGraph = ({ data = [] }) => {

  const chartData = {
    labels: [
      "1 Nov",
      "5 Nov",
      "10 Nov",
      "15 Nov",
      "20 Nov",
      "25 Nov",
      "30 Nov",
    ],

    datasets: [
      {
        label: "Gross Sales",
        data: data.map((v) => Math.round(v * 1.35)),
        backgroundColor: "#013499",
        borderRadius: 4,
        barThickness: 18,
      },
      {
        label: "Net Earnings",
        data: data,
        backgroundColor: "#fc0",
        borderRadius: 4,
        barThickness: 18,
      },
    ],
  };

  return (
    <div
      className="border rounded-1 p-3 bg-white"
      style={{ minHeight: "350px" }}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="fw-semibold">Earnings Trend</div>
        <small className="text-secondary">November 2026</small>
      </div>

      <div style={{ height: "285px", position: "relative" }}>
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  usePointStyle: true,
                  boxWidth: 8,
                  padding: 20,
                },
              },
              tooltip: {
                callbacks: {
                  label: (context) =>
                    `${context.dataset.label}: ₹${Number(
                      context.raw
                    ).toLocaleString("en-IN")}`,
                },
              },
            },

            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: (value) =>
                    `₹${Number(value).toLocaleString("en-IN")}`,
                },
              },
              x: {
                grid: {
                  display: false,
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default EarningsSummaryGraph;
