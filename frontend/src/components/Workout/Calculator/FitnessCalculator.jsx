import React from "react";
import CaloriesBurnedCalculator from "./CaloriesBurnedCalculator";
import BMICard from "./Bmi";   // ✅ fixed import name
import HeartRateCalculator from "./HR"; // ✅ fixed import name

const FitnessCalculators = () => {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🧮 Fitness Calculators</h2>
      <div className="row">
        <div className="col-md-4 mb-3">
          <CaloriesBurnedCalculator />
        </div>
        <div className="col-md-4 mb-3">
          <BMICard />
        </div>
        <div className="col-md-4 mb-3">
          <HeartRateCalculator />
        </div>
      </div>
    </div>
  );
};

export default FitnessCalculators;
