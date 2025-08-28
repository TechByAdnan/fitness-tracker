import React from "react";
import { Card, Container } from "react-bootstrap";

const LearnMore = () => {
  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm">
        <h2 className="text-center mb-3">Learn More About FitTrack</h2>
        <p>
          <strong>FitTrack</strong> is your personal fitness companion that helps
          you track calories, monitor workouts, calculate BMI, set goals, and 
          manage your overall fitness journey in one place.
        </p>

        <h4 className="mt-4">Key Features</h4>
        <ul>
          <li>Calorie tracking with daily logs</li>
          <li>Workout planning (Cardio, Yoga, Strength)</li>
          <li>BMI & Fitness calculators</li>
          <li>Charts & dashboards for progress</li>
          <li>Goal setting and progress monitoring</li>
        </ul>

        <h4 className="mt-4">Future Scope</h4>
        <ul>
          <li>Integration with wearable devices (smartwatch, fitness bands)</li>
          <li>AI-based personalized meal and workout recommendations</li>
          <li>Community features like challenges & leaderboards</li>
          <li>Push notifications for reminders and progress</li>
          <li>Offline mode with local storage</li>
        </ul>

        <p className="mt-3">
          We believe FitTrack can become a one-stop solution for health and
          fitness enthusiasts, helping users stay motivated and achieve their
          fitness goals more effectively.
        </p>
      </Card>
    </Container>
  );
};

export default LearnMore;
