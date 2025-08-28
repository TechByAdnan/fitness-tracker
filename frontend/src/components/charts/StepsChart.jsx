import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const StepsChart = ({ data }) => {
  const defaultData = [
    { day: "Mon", steps: 5000 },
    { day: "Tue", steps: 7200 },
    { day: "Wed", steps: 6600 },
    { day: "Thu", steps: 8100 },
    { day: "Fri", steps: 9000 },
    { day: "Sat", steps: 12000 },
    { day: "Sun", steps: 7000 },
  ];

  const chartData = data && data.length ? data : defaultData;

  return (
    <div className="card p-3 h-100">
      <h5 className="mb-3">🚶 Steps per Week</h5>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="steps" fill="#4CAF50" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StepsChart;
