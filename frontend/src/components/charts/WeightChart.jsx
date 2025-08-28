import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const WeightChart = ({ data }) => {
  const defaultData = [
    { week: "W1", weight: 72 },
    { week: "W2", weight: 71.5 },
    { week: "W3", weight: 71 },
    { week: "W4", weight: 70.5 },
    { week: "W5", weight: 70 },
  ];

  const chartData = data && data.length ? data : defaultData;

  return (
    <div className="card p-3 h-100">
      <h5 className="mb-3">⚖️ Weight Progress</h5>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="weight" stroke="#2196F3" fill="#90CAF9" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeightChart;
