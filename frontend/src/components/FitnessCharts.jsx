import React, { useState } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const FitnessCharts = () => {
  const [data, setData] = useState([
    { day: "Day 1", heartRate: 70, calories: 200 },
    { day: "Day 2", heartRate: 85, calories: 250 },
    { day: "Day 3", heartRate: 78, calories: 220 },
  ]);

  const [day, setDay] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [calories, setCalories] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!day || !heartRate || !calories) return;

    setData([...data, { day, heartRate: parseInt(heartRate), calories: parseInt(calories) }]);

    setDay("");
    setHeartRate("");
    setCalories("");
  };

  return (
    <div className="p-4">
      <h3>User Fitness Progress</h3>

      {/* User Input Form */}
      <form onSubmit={handleSubmit} className="mb-3">
        <input
          type="text"
          placeholder="Day (e.g. Day 4)"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Heart Rate"
          value={heartRate}
          onChange={(e) => setHeartRate(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Calories Burned"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          required
        />
        <button type="submit">Add Data</button>
      </form>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <Line type="monotone" dataKey="heartRate" stroke="#ff7300" />
          <Line type="monotone" dataKey="calories" stroke="#387908" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FitnessCharts;
