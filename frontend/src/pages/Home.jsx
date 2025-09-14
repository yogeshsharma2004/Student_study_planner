


import React from "react";
import "../Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>📚 Student Study Planner & Productivity Tracker</h1>
        <p>
          Take full control of your learning journey. Plan, organize, and track
          your studies with an all-in-one platform designed to help students stay
          productive, stress-free, and focused.
        </p>
        <Link to="/register" className="cta-btn">
          Get Started
        </Link>
      </section>

      {/* Features Section */}
      <section className="features">
        {/* Study Scheduling */}
        <div className="feature-row">
          <div className="feature-text">
            <h2>🗓 Study Scheduling</h2>
            <p>
              Create a structured study timetable tailored to your subjects and
              goals. With smart scheduling, you can allocate time effectively,
              avoid last-minute stress, and achieve a consistent daily routine
              that maximizes productivity without burnout.
            </p>
            <Link to="/study-scheduling" className="feature-link">
              Explore Study Scheduling →
            </Link>
          </div>
          <div className="feature-visual">📅</div>
        </div>

        {/* Task Management */}
        <div className="feature-row reverse">
          <div className="feature-text">
            <h2>✅ Task Management</h2>
            <p>
              Break down big projects into manageable tasks, set clear deadlines,
              and track completion with ease. This section helps you prioritize
              effectively, reduce procrastination, and stay motivated as you tick
              off tasks one by one.
            </p>
            <Link to="/taskmanagement" className="feature-link">
              Explore Task Management →
            </Link>
          </div>
          <div className="feature-visual">📝</div>
        </div>

        {/* Progress Tracking */}
        <div className="feature-row">
          <div className="feature-text">
            <h2>📊 Progress Tracking</h2>
            <p>
              Visualize your study progress with interactive charts and
              analytics. Identify strong and weak areas, monitor consistency, and
              celebrate milestones as you move closer to your academic goals.
            </p>
            <Link to="/progress-tracking" className="feature-link">
              Explore Progress Tracking →
            </Link>
          </div>
          <div className="feature-visual">📈</div>
        </div>

        {/* Reminders */}
        <div className="feature-row reverse">
          <div className="feature-text">
            <h2>🔔 Reminders</h2>
            <p>
              Never miss a deadline again. Set smart reminders for assignments,
              exams, and study breaks. Get timely notifications that keep you
              focused and prevent last-minute stress or forgotten commitments.
            </p>
            <Link to="/reminders" className="feature-link">
              Explore Reminders →
            </Link>
          </div>
          <div className="feature-visual">⏰</div>
        </div>

        {/* Subject & Resource Management */}
        <div className="feature-row">
          <div className="feature-text">
            <h2>📂 Subject & Resource Management</h2>
            <p>
              Organize all your subjects, notes, PDFs, and resources in one
              place. This feature centralizes your study material, making it easy
              to find what you need quickly and helping you maintain a clutter-free
              digital study environment.
            </p>
            <Link
              to="/subject-resource-management"
              className="feature-link"
            >
              Explore Resources →
            </Link>
          </div>
          <div className="feature-visual">📚</div>
        </div>
      </section>
    </div>
  );
};

export default Home;
