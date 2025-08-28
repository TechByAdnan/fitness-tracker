import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row className="align-items-center">
          {/* Brand / About */}
          <Col md={4} className="mb-3">
            <h5>FitTrack</h5>
            <p>
              Track your workouts, monitor nutrition, and achieve your fitness
              goals with ease.
            </p>
          </Col>

          {/* Team Names in Center */}
          <Col md={4} className="text-center mb-3">
            <h6>Our Team</h6>
            <p className="mb-0">Mohd Adnan, Nancy Yadav</p>
          </Col>

          {/* Social Icons at Right */}
          <Col md={4} className="text-end mb-3">
            <h6 className="mb-2">Connect with Us</h6>
            <div className="d-flex justify-content-end align-items-center gap-3 flex-nowrap">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-light"
                aria-label="Facebook"
                title="Facebook"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-light"
                aria-label="Instagram"
                title="Instagram"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-light"
                aria-label="Twitter"
                title="Twitter"
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-light"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={24} />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="border-light" />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} FitTrack. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
