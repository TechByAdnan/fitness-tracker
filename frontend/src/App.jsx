import React, { useState } from "react";
import {  Routes, Route } from "react-router-dom";

import Navbarr from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import WorkoutCard from "./components/Workout/WorkoutCard";
import FitnessCalculator from "./components/Workout/Calculator/FitnessCalculator";
import FitnessCharts from "./components/FitnessCharts";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./components/charts/Dashboard";
import Running from "./components/Workout/cardio/Running";
import YogaSection from "./components/Workout/yoga/YogaSection";
import Meal from "./components/mealPlan/Meal";
import CalorieTrack from "./components/mealPlan/CalorieTrack";
import Goals from "./components/Goals";
import LearnMore from "./components/Workout/yoga/LearnMore";





const App = () => {
  // State to store user data (array of objects)
  const [fitnessData, setFitnessData] = useState([]);

  // Function to handle new input from FitnessCalculator
  const handleAddData = (newEntry) => {
    setFitnessData((prevData) => [...prevData, newEntry]);
  };

  return (
    
      <div className="flex flex-col min-h-screen">
        <Navbarr />

        <main className="flex-grow">
          <Routes>
            {/* Home/Dashboard Page */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <WorkoutCard />
                  <h1 className="text-center mt-3">🏋️ FitTrack Dashboard</h1>
                  <FitnessCharts data={fitnessData} />
                  <FitnessCalculator onAddData={handleAddData} />
                </>
              }
            />

            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard/>}></Route>
            <Route path="/cardio" element={<Running/>}></Route>
            <Route path="/yoga" element={<YogaSection/>}></Route>
            <Route path="/meal" element={<Meal/>}></Route>
            <Route path="/calorietrack" element={<CalorieTrack />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/learnmore" element={<LearnMore />} />


            {/* 404 Fallback */}
            <Route path="*" element={<h2 className="text-center mt-10">Page Not Found</h2>} />
          </Routes>
        </main>

        <Footer />
      </div>
    
  );
};

export default App;
