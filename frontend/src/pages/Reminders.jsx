// import React, { useState, useEffect } from "react";
// import "../Reminders.css";



// const Reminders = () => {
//   // Task Reminders
//   const [task, setTask] = useState("");
//   const [taskDate, setTaskDate] = useState("");
//   const [taskList, setTaskList] = useState([]);

//   // Exam Countdown
//   const [examName, setExamName] = useState("");
//   const [examDate, setExamDate] = useState("");
//   const [daysLeft, setDaysLeft] = useState(null);

//   // Break Alerts
//   const [breakInterval, setBreakInterval] = useState(60); // minutes
//   const [breakMessage, setBreakMessage] = useState("");

//   // Handle adding a task reminder
//   const addTaskReminder = () => {
//     if (task && taskDate) {
//       setTaskList([...taskList, { name: task, date: taskDate }]);
//       setTask("");
//       setTaskDate("");
//     }
//   };

//   // Calculate Exam Countdown
//   useEffect(() => {
//     if (examDate) {
//       const interval = setInterval(() => {
//         const now = new Date();
//         const exam = new Date(examDate);
//         const diff = exam - now;
//         setDaysLeft(Math.ceil(diff / (1000 * 60 * 60 * 24)));
//       }, 1000);
//       return () => clearInterval(interval);
//     }
//   }, [examDate]);

//   // Break Alerts
//   useEffect(() => {
//     if (breakInterval > 0) {
//       const timer = setInterval(() => {
//         setBreakMessage("⏳ Time to take a short break!");
//         setTimeout(() => setBreakMessage(""), 5000);
//       }, breakInterval * 60 * 1000); // convert to ms
//       return () => clearInterval(timer);
//     }
//   }, [breakInterval]);

//   return (
//     <div className="reminders-container">
//       <h1>🔔 Reminders</h1>

//       {/* Task Reminders */}
//       <section className="reminder-section">
//         <h2>✅ Task Reminders</h2>
//         <input
//           type="text"
//           placeholder="Enter task name"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <input
//           type="datetime-local"
//           value={taskDate}
//           onChange={(e) => setTaskDate(e.target.value)}
//         />
//         <button onClick={addTaskReminder}>Add Reminder</button>

//         <ul>
//           {taskList.map((t, index) => (
//             <li key={index}>
//               {t.name} — {new Date(t.date).toLocaleString()}
//             </li>
//           ))}
//         </ul>
//       </section>

//       {/* Exam Countdown */}
//       <section className="reminder-section">
//         <h2>📅 Exam Countdown</h2>
//         <input
//           type="text"
//           placeholder="Enter exam name"
//           value={examName}
//           onChange={(e) => setExamName(e.target.value)}
//         />
//         <input
//           type="date"
//           value={examDate}
//           onChange={(e) => setExamDate(e.target.value)}
//         />
//         {daysLeft !== null && (
//           <p>
//             📝 {examName || "Exam"} is in{" "}
//             <strong>{daysLeft} days</strong>
//           </p>
//         )}
//       </section>

//       {/* Break Alerts */}
//       <section className="reminder-section">
//         <h2>☕ Break Alerts</h2>
//         <input
//           type="number"
//           min="1"
//           placeholder="Break interval (minutes)"
//           value={breakInterval}
//           onChange={(e) => setBreakInterval(e.target.value)}
//         />
//         {breakMessage && <p className="break-alert">{breakMessage}</p>}
//       </section>
//     </div>
//   );
// };

// export default Reminders;
import React, { useState, useEffect } from "react";
import "../Reminders.css";

const Reminders = () => {
  // Task Reminders
  const [task, setTask] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskList, setTaskList] = useState([]);

  // Exam Countdown
  const [examName, setExamName] = useState("");
  const [examDate, setExamDate] = useState("");
  const [daysLeft, setDaysLeft] = useState(null);

  // Break Alerts
  const [breakInterval, setBreakInterval] = useState(60); // minutes
  const [timeLeft, setTimeLeft] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // Handle adding a task reminder
  const addTaskReminder = () => {
    if (task && taskDate) {
      setTaskList([...taskList, { name: task, date: taskDate }]);
      setTask("");
      setTaskDate("");
    }
  };

  // Calculate Exam Countdown
  useEffect(() => {
    if (examDate) {
      const interval = setInterval(() => {
        const now = new Date();
        const exam = new Date(examDate);
        const diff = exam - now;
        setDaysLeft(Math.ceil(diff / (1000 * 60 * 60 * 24)));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [examDate]);

  // Break Alerts countdown
  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      alert("☕ Time to take a break! Relax for a while.");
    }
    return () => clearInterval(timer);
  }, [timeLeft, isRunning]);

  const startBreakTimer = () => {
    if (breakInterval && breakInterval > 0) {
      setTimeLeft(breakInterval * 60); // minutes → seconds
      setIsRunning(true);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="reminders-container">
      <h1>🔔 Reminders</h1>

      {/* Task Reminders */}
      <section className="reminder-section">
        <h2>✅ Task Reminders</h2>
        <input
          type="text"
          placeholder="Enter task name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="datetime-local"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
        />
        <button onClick={addTaskReminder}>Add Reminder</button>

        <ul>
          {taskList.map((t, index) => (
            <li key={index}>
              {t.name} — {new Date(t.date).toLocaleString()}
            </li>
          ))}
        </ul>
      </section>

      {/* Exam Countdown */}
      <section className="reminder-section">
        <h2>📅 Exam Countdown</h2>
        <input
          type="text"
          placeholder="Enter exam name"
          value={examName}
          onChange={(e) => setExamName(e.target.value)}
        />
        <input
          type="date"
          value={examDate}
          onChange={(e) => setExamDate(e.target.value)}
        />
        {daysLeft !== null && (
          <p>
            📝 {examName || "Exam"} is in <strong>{daysLeft} days</strong>
          </p>
        )}
      </section>

      {/* Break Alerts */}
      <section className="reminder-section">
        <h2>☕ Break Alerts</h2>
        <input
          type="number"
          min="1"
          placeholder="Break interval (minutes)"
          value={breakInterval}
          onChange={(e) => setBreakInterval(e.target.value)}
        />
        <button onClick={startBreakTimer} disabled={isRunning}>
          Start Break Timer
        </button>

        {isRunning && (
          <p className="break-alert">
            ⏳ Break in: <strong>{formatTime(timeLeft)}</strong>
          </p>
        )}
      </section>
    </div>
  );
};

export default Reminders;
