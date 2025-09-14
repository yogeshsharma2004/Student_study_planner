import React, { useState, useEffect } from "react";
import "../ProgressTracking.css";

const ProgressTracking = () => {
  // Dummy Data for now – later you can fetch from Context/Backend
  const [tasks, setTasks] = useState([
    { title: "Complete Assignment", completed: true },
    { title: "Revise Chapter 3", completed: false },
    { title: "Prepare PPT", completed: true },
  ]);

  const [studySessions, setStudySessions] = useState([
    { subject: "Math", topic: "Algebra", completed: true, finishedInTime: true },
    { subject: "Science", topic: "Physics", completed: true, finishedInTime: false },
    { subject: "History", topic: "WW2", completed: false, finishedInTime: false },
  ]);

  // Progress Calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  const totalSessions = studySessions.length;
  const completedSessions = studySessions.filter((s) => s.completed).length;
  const onTimeSessions = studySessions.filter((s) => s.completed && s.finishedInTime).length;

  const taskAccuracy = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const studyAccuracy = totalSessions > 0 ? Math.round((onTimeSessions / totalSessions) * 100) : 0;

  return (
    <div className="progress-container">
      <header className="progress-header">
        <h1>📊 Progress Tracking</h1>
        <p>Track your learning efficiency and stay on top of your goals.</p>
      </header>

      {/* Task Progress */}
      <section className="progress-section">
        <h2>✅ Task Management Progress</h2>
        <div className="progress-card">
          <p>
            Completed {completedTasks} out of {totalTasks} tasks
          </p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${taskAccuracy}%` }}
            ></div>
          </div>
          <p className="accuracy">Accuracy: {taskAccuracy}%</p>
        </div>
      </section>

      {/* Study Progress */}
      <section className="progress-section">
        <h2>📚 Study Scheduling Progress</h2>
        <div className="progress-card">
          <p>
            Completed {completedSessions} out of {totalSessions} study sessions
          </p>
          <p>{onTimeSessions} sessions finished on time</p>
          <div className="progress-bar">
            <div
              className="progress-fill study"
              style={{ width: `${studyAccuracy}%` }}
            ></div>
          </div>
          <p className="accuracy">On-Time Completion: {studyAccuracy}%</p>
        </div>
      </section>
    </div>
  );
};

export default ProgressTracking;
