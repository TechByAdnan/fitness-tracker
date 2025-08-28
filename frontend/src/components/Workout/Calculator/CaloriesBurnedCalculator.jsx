import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function CaloriesBurnedCalculator() {
  const [weight, setWeight] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState(null);

  // Simple formula: Calories = (MET × weight in kg × time in hours)
  // Example: Running MET = 8
  const calculateCalories = () => {
    if (weight > 0 && duration > 0) {
      const MET = 8;
      const caloriesBurned = (MET * weight * (duration / 60)).toFixed(2);
      setCalories(caloriesBurned);
    }
  };

  return (
    <Card className="p-3 shadow rounded">
      <h4 className="text-center">🔥 Calories Burned Calculator</h4>
      <Form>
        <Form.Group className="mb-2">
          <Form.Label>Weight (kg)</Form.Label>
          <Form.Control
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Duration (minutes)</Form.Label>
          <Form.Control
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </Form.Group>

        <Button variant="success" onClick={calculateCalories}>
          Calculate
        </Button>
      </Form>

      {calories && (
        <p className="mt-2 text-center">You burned: {calories} kcal</p>
      )}
    </Card>
  );
}

export default CaloriesBurnedCalculator;
