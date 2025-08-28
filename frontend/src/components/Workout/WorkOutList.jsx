import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import WorkoutCard from "./WorkoutCard";

const WorkOutList = () => {
  const workouts = [
    {
      title: "Cardio Blast",
      description: "High intensity cardio to boost endurance.",
      duration: "30 mins",
      calories: "250 kcal",
      image: "https://via.placeholder.com/300x200?text=Cardio",
    },
    {
      title: "Strength Training",
      description: "Build muscle and strength with guided sets.",
      duration: "45 mins",
      calories: "350 kcal",
      image: "https://via.placeholder.com/300x200?text=Strength",
    },
    {
      title: "Yoga Flow",
      description: "Relax and improve flexibility with yoga.",
      duration: "40 mins",
      calories: "180 kcal",
      image: "https://via.placeholder.com/300x200?text=Yoga",
    },
  ];

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Available Workouts</h2>
      <Row>
        {workouts.map((workout, index) => (
          <Col md={4} key={index}>
            <WorkoutCard {...workout} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default WorkOutList;
