import React, { useState } from "react";
import { Card, Button, Form, Table, Container } from "react-bootstrap";

const CalorieTrack = () => {
  const [food, setFood] = useState("");
  const [calories, setCalories] = useState("");
  const [items, setItems] = useState([]);

  // Add item
  const addItem = (e) => {
    e.preventDefault();
    if (food.trim() === "" || calories === "" || isNaN(calories)) return;

    const newItem = { id: Date.now(), food, calories: parseInt(calories) };
    setItems([...items, newItem]);
    setFood("");
    setCalories("");
  };

  // Remove item
  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Total calories
  const totalCalories = items.reduce((sum, item) => sum + item.calories, 0);

  // Predefined high-calorie daily foods
  const highCalorieFoods = [
    { id: 1, food: "Burger (1 medium)", calories: 295 },
    { id: 2, food: "Pizza (1 slice)", calories: 285 },
    { id: 3, food: "French Fries (100g)", calories: 312 },
    { id: 4, food: "Chocolate Bar (40g)", calories: 210 },
    { id: 5, food: "Ice Cream (1 cup)", calories: 275 },
    { id: 6, food: "Soft Drink (330ml can)", calories: 140 },
    { id: 7, food: "Fried Chicken (1 piece)", calories: 320 },
    { id: 8, food: "Doughnut (1 medium)", calories: 195 },
    { id: 9, food: "Cheese (100g)", calories: 402 },
    { id: 10, food: "Butter (1 tbsp)", calories: 102 },
    { id: 11, food: "White Rice (1 cup)", calories: 204 },
    { id: 12, food: "Potato Chips (100g)", calories: 536 },
    { id: 13, food: "Milkshake (1 glass)", calories: 350 },
    { id: 14, food: "Cake (1 slice)", calories: 260 },
    { id: 15, food: "Pasta with Cream Sauce (1 cup)", calories: 400 },
  ];

  return (
    <Container className="mt-4">
      <Card className="shadow-lg p-3 rounded-4">
        <Card.Body>
          <Card.Title className="text-center fs-3 mb-4">
            🍎 Calorie Tracker
          </Card.Title>

          {/* Form */}
          <Form onSubmit={addItem} className="d-flex gap-2 flex-wrap">
            <Form.Control
              type="text"
              placeholder="Enter food name"
              value={food}
              onChange={(e) => setFood(e.target.value)}
              required
            />
            <Form.Control
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              required
            />
            <Button type="submit" variant="success">
              Add
            </Button>
          </Form>

          {/* User Added Items Table */}
          {items.length > 0 ? (
            <Table striped bordered hover responsive className="mt-4">
              <thead>
                <tr className="text-center">
                  <th>#</th>
                  <th>Food</th>
                  <th>Calories</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item.id} className="text-center">
                    <td>{index + 1}</td>
                    <td>{item.food}</td>
                    <td>{item.calories}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-center mt-4 text-muted">
              No food items added yet.
            </p>
          )}

          {/* Total Calories */}
          <h4 className="text-center mt-3">
            🔥 Total Calories:{" "}
            <span className="text-success">{totalCalories}</span>
          </h4>
        </Card.Body>
      </Card>

      {/* High Calorie Foods List */}
      <Card className="shadow-lg p-3 rounded-4 mt-4">
        <Card.Body>
          <Card.Title className="text-center fs-4 mb-3">
            ⚠️ Common High-Calorie Foods to Watch Out For
          </Card.Title>
          <Table striped bordered hover responsive>
            <thead>
              <tr className="text-center">
                <th>#</th>
                <th>Food</th>
                <th>Calories (kcal)</th>
              </tr>
            </thead>
            <tbody>
              {highCalorieFoods.map((item) => (
                <tr key={item.id} className="text-center">
                  <td>{item.id}</td>
                  <td>{item.food}</td>
                  <td>{item.calories}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CalorieTrack;
