import React from "react";
import { Container, Row, Col, Button, Card, Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";

const Hero = () => {
  const heroImages = [
    "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=800&auto=format&fit=crop&q=60",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="d-flex align-items-center text-white"
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle, rgba(238,174,202,1) 0%, rgba(148,187,233,1) 100%)",
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-center text-md-start">
              <h1 className="display-3 fw-bold">Track Your Fitness Journey</h1>
              <p className="lead">
                Monitor workouts, log nutrition, and achieve your goals with
                FitTrack. Stay consistent, stay healthy.
              </p>
              <Button as={Link} to="/login" variant="light" size="lg" className="me-2">
                Get Started
              </Button>
            <Link to="/learnmore">
             <Button variant="outline-light" size="lg">
              Learn More
              </Button>
            </Link>
            </Col>

            {/* Image Carousel Section */}
            <Col md={6} className="text-center">
              <Carousel fade interval={2000} pause={false}>
                {heroImages.map((img, index) => (
                  <Carousel.Item key={index}>
                    <img
                      src={img}
                      alt={`Fitness ${index + 1}`}
                      className="d-block w-100 rounded shadow-lg hero-img"
                    />
                  </Carousel.Item>
                ))}
              </Carousel>
            </Col>
          </Row>

          {/* Scroll Button */}
          <div className="text-center mt-5">
            <a href="#testimonials" className="text-white">
              <i
                className="bi bi-arrow-down-circle-fill"
                style={{ fontSize: "3rem" }}
              ></i>
            </a>
          </div>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-5"
        style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
      >
        <Container>
          <h2 className="fw-bold text-center mb-5">What Our Users Say</h2>
          <Row>
            {[
              {
                text: "Tracking my daily steps and calories has never been this simple. I feel more focused and energetic every day!",
                name: "Arjun Mehta",
                role: "Fitness Blogger",
              },
              {
                text: "Finally, an app where I can see my sleep, workouts, and nutrition all together. It keeps me consistent.",
                name: "Priya Nair",
                role: "Wellness Coach",
              },
              {
                text: "The reminders and progress charts keep me on track. It feels like having a personal trainer in my pocket.",
                name: "Karan Malhotra",
                role: "CrossFit Athlete",
              },
              {
                text: "This tracker motivates me to push harder at the gym. I’ve already hit milestones I thought were impossible.",
                name: "Neha Singh",
                role: "Yoga Instructor",
              },
              {
                text: "Meal logging is super quick and accurate. I can actually balance my diet without overthinking.",
                name: "Vikram Desai",
                role: "Nutritionist",
              },
              {
                text: "The design is clean and smooth. I enjoy checking my progress every morning before I start my run.",
                name: "Aisha Khan",
                role: "Cyclist",
              },
            ].map((testimonial, index) => (
              <Col md={4} className="mb-4" key={index}>
                <Card
                  className="shadow-sm h-100 border-0 testimonial-card"
                  style={{ transition: "all 0.3s ease" }}
                >
                  <Card.Body>
                    <Card.Text className="fst-italic">
                      “{testimonial.text}”
                    </Card.Text>
                    <Card.Title className="fw-bold mt-3">
                      {testimonial.name}
                    </Card.Title>
                    <small className="text-muted">{testimonial.role}</small>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Custom CSS */}
      <style>
        {`
          .testimonial-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          }
          .hero-img {
            height: 400px;      /* Fixed height */
            object-fit: cover; /* Crops while keeping aspect ratio */
          }
        `}
      </style>
    </div>
  );
};

export default Hero;
