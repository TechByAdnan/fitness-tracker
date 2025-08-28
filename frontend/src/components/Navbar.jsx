import React, { useState, useEffect } from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

const Navbarr = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState("dark");

  // Apply theme to body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <Navbar bg={theme} variant={theme} expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          FitTrack
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/dashboard">
              Dashboard
            </Nav.Link>
            <NavDropdown title="Workouts" id="workouts-dropdown">
              <NavDropdown.Item as={Link} to="/cardio">
                Cardio
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/yoga">
                Yoga
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Nutrition" id="nutrition-dropdown">
              <NavDropdown.Item as={Link} to="/meal">
                Meal Plans
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/calorietrack">
                Calorie Tracker
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/goals">
              Goals
            </Nav.Link>
          </Nav>

          <Nav className="align-items-center">
            <Nav.Link as={Link} to="/login">
              Login
            </Nav.Link>
            <Nav.Link as={Link} to="/signup">
              Sign Up
            </Nav.Link>

            {/* Theme Toggle Icon */}
            <Nav.Link onClick={toggleTheme} style={{ cursor: "pointer" }}>
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navbarr;
