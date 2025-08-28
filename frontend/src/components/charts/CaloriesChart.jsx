import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const CaloriesChart = ({ data }) => {
  const defaultData = [
    { day: "Mon", burned: 2200, intake: 2000 },
    { day: "Tue", burned: 2500, intake: 2300 },
    { day: "Wed", burned: 1800, intake: 2000 },
    { day: "Thu", burned: 2600, intake: 2400 },
    { day: "Fri", burned: 3000, intake: 2700 },
    { day: "Sat", burned: 3500, intake: 3200 },
    { day: "Sun", burned: 2000, intake: 2100 },
  ];

  const chartData = data && data.length ? data : defaultData;

  return (
    <div className="card p-3 h-100">
      <h5 className="mb-3"> Calories Burned vs Intake</h5>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="burned" stroke="#FF5733" />
            <Line type="monotone" dataKey="intake" stroke="#3F51B5" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CaloriesChart;
