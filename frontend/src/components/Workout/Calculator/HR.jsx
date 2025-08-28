import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

function HeartRateCalculator() {
  const [age, setAge] = useState("");
  const [maxHR, setMaxHR] = useState(null);

  const calculateHeartRate = () => {
    if (age > 0) {
      setMaxHR(220 - age);
    }
  };

  return (
    <Card className="p-3 shadow rounded">
      <h4 className="text-center">❤️ Heart Rate Calculator</h4>
      <Form>
        <Form.Group className="mb-2">
          <Form.Label>Age</Form.Label>
          <Form.Control
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </Form.Group>
        <Button variant="danger" onClick={calculateHeartRate}>
          Calculate
        </Button>
      </Form>

      {maxHR && (
        <p className="mt-2 text-center">Your Max Heart Rate: {maxHR} bpm</p>
      )}
    </Card>
  );
}

export default HeartRateCalculator;
