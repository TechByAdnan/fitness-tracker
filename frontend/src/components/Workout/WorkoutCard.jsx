import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";


const workouts = [
  {
    title: "Sun Salutation",
    description: "A complete yoga sequence that energizes the body.",
    duration: 15,
    image: "http://www.yogajournal.com/wp-content/uploads/sites/17/2014/11/kinomacgregorastavakrasana.jpg",
  },
  {
    title: "Cardio Blast",
    description: "High intensity cardio to improve stamina.",
    duration: 20,
    image: "https://seodesignchicago.com/wp-content/uploads/2020/10/female-yoga-group-training-with-instructor-P3CY75S-1.jpg",
  },
  {
    title: "Strength Training",
    description: "Build strength with guided weight training.",
    duration: 30,
    image: "https://runningmagazine.ca/wp-content/uploads/2020/07/Screen-Shot-2020-07-19-at-4.10.38-PM.jpg",
  },
  {
    title: "Meditation",
    description: "Calm your mind and improve focus.",
    duration: 10,
    image: "https://getwallpapers.com/wallpaper/full/9/2/7/573065.jpg",
  },
  {
    title: "Yoga Flow",
    description: "Improve flexibility and reduce stress.",
    duration: 25,
    image: "https://i.ytimg.com/vi/IKzkc3FWx7g/maxresdefault.jpg",
  },
];


const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);

const WorkoutPage = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Workout & Yoga Plan</h2>
      <Row>
        {workouts.map((workout, index) => (
          <Col md={4} className="mb-4" key={index}>
            <Card className="shadow-lg workout-card h-100" style={{ borderRadius: "12px" }}>
              <Card.Img
                variant="top"
                src={workout.image}
                alt={workout.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title className="fw-bold">{workout.title}</Card.Title>
                <Card.Text>{workout.description}</Card.Text>
                <Card.Text>
                  <strong>Duration:</strong> {workout.duration} mins
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="text-center mt-4 p-3 bg-light rounded shadow-sm">
        <h4>Total Duration: {totalDuration} mins</h4>
      </div>
    </Container>
  );
};

export default WorkoutPage;
