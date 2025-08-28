import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function BMICard() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
      setBmi(bmiValue);
    }
  };

  return (
    <Card className="p-3 shadow rounded">
      <h4 className="text-center">⚖️ BMI Calculator</h4>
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
          <Form.Label>Height (cm)</Form.Label>
          <Form.Control
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" onClick={calculateBMI}>
          Calculate
        </Button>
      </Form>

      {bmi && <p className="mt-2 text-center">Your BMI is: {bmi}</p>}
    </Card>
  );
}

export default BMICard;
