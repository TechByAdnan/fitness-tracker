import React, { useState } from "react";
import { Card, Form, Button, Table, ProgressBar } from "react-bootstrap";

const Goals = () => {
  const [goal, setGoal] = useState("");
  const [target, setTarget] = useState("");
  const [progress, setProgress] = useState("");
  const [goals, setGoals] = useState([]);

  // Add new goal
  const addGoal = (e) => {
    e.preventDefault();
    if (goal && target) {
      const newGoal = {
        id: Date.now(),
        goal,
        target,
        progress: progress || 0,
      };
      setGoals([...goals, newGoal]);
      setGoal("");
      setTarget("");
      setProgress("");
    }
  };

  return (
    <Card className="p-3 mt-3">
      <h3>My Fitness Goals</h3>

      {/* Add Goal Form */}
      <Form onSubmit={addGoal} className="mb-3">
        <Form.Group>
          <Form.Label>Goal</Form.Label>
          <Form.Control
            type="text"
            placeholder="e.g. Lose 5kg, Run 10km, Workout 4 days/week"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mt-2">
          <Form.Label>Target</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter target number (e.g. 5, 10, etc.)"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mt-2">
          <Form.Label>Progress</Form.Label>
          <Form.Control
            type="number"
            placeholder="Current progress"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
          />
        </Form.Group>

        <Button type="submit" className="mt-3">
          Add Goal
        </Button>
      </Form>

      {/* Goals List */}
      {goals.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Goal</th>
              <th>Target</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {goals.map((g) => (
              <tr key={g.id}>
                <td>{g.goal}</td>
                <td>{g.target}</td>
                <td>
                  <ProgressBar
                    now={(g.progress / g.target) * 100}
                    label={`${g.progress}/${g.target}`}
                  />
                </td>
                <td>
                  {g.progress >= g.target ? "✅ Completed" : "⏳ In Progress"}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No goals added yet.</p>
      )}
    </Card>
  );
};

export default Goals;
