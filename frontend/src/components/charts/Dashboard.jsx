import React, { useEffect, useState } from "react";
import StepsChart from "./StepsChart";
import CaloriesChart from "./CaloriesChart";
import WeightChart from "./WeightChart";
import axios from "axios";

const Dashboard = () => {
  // local state for dynamic data
  const [stepsData, setStepsData] = useState([]);
  const [caloriesData, setCaloriesData] = useState([]);
  const [weightData, setWeightData] = useState([]);

  useEffect(() => {
    // Example: fetch from your backend endpoints
    // Replace URLs with your API endpoints that return arrays in chart-friendly format
    const fetchData = async () => {
      try {
        
      } catch (err) {
        console.error("Error fetching dashboard data", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container my-4">
      <div className="row g-4">
        <div className="col-12 col-md-6">
          <StepsChart data={stepsData} />
        </div>
        <div className="col-12 col-md-6">
          <CaloriesChart data={caloriesData} />
        </div>
        <div className="col-12">
          <WeightChart data={weightData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
