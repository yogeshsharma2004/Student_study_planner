

import React, { useState, useEffect } from "react";
import "../StudyScheduling.css";

const StudyScheduling = () => {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [timeBlock, setTimeBlock] = useState(""); // in minutes

  // Add a subject
  const addSubject = () => {
    if (newSubject.trim() === "") return;
    setSubjects([...subjects, { id: Date.now(), name: newSubject, topics: [] }]);
    setNewSubject("");
  };

  // Add a topic with countdown
  const addTopic = (subjectId) => {
    if (newTopic.trim() === "" || timeBlock.trim() === "") return;

    const durationMs = parseInt(timeBlock) * 60 * 1000; // convert minutes → ms
    const endTime = Date.now() + durationMs;

    setSubjects(
      subjects.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              topics: [
                ...subject.topics,
                {
                  id: Date.now(),
                  name: newTopic,
                  duration: durationMs,
                  endTime,
                  remaining: durationMs,
                  completed: false,
                },
              ],
            }
          : subject
      )
    );

    setNewTopic("");
    setTimeBlock("");
  };

  // Countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setSubjects((prevSubjects) =>
        prevSubjects.map((subject) => ({
          ...subject,
          topics: subject.topics.map((topic) => {
            if (topic.completed || !topic.endTime) return topic;

            const remaining = topic.endTime - Date.now();
            return {
              ...topic,
              remaining: remaining > 0 ? remaining : 0,
            };
          }),
        }))
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Toggle topic completion
  const toggleComplete = (subjectId, topicId) => {
    setSubjects(
      subjects.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              topics: subject.topics.map((topic) =>
                topic.id === topicId
                  ? { ...topic, completed: !topic.completed }
                  : topic
              ),
            }
          : subject
      )
    );
  };

  // Delete a topic
  const deleteTopic = (subjectId, topicId) => {
    setSubjects(
      subjects.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              topics: subject.topics.filter((topic) => topic.id !== topicId),
            }
          : subject
      )
    );
  };

  // Delete a subject
  const deleteSubject = (subjectId) => {
    setSubjects(subjects.filter((subject) => subject.id !== subjectId));
  };

  // Format time mm:ss
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div className="study-scheduling-container">
      <header className="study-header">
        <h1>🗓 Study Scheduling</h1>
        <p>Organize your study plan, add subjects & topics, allocate time, and track progress.</p>
      </header>

      {/* Add Subject */}
      <div className="add-section">
        <input
          type="text"
          placeholder="Enter subject name"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
        />
        <button onClick={addSubject}>Add Subject</button>
      </div>

      {/* Subject List */}
      <div className="subjects-list">
        {subjects.map((subject) => (
          <div key={subject.id} className="subject-card">
            <div className="subject-header">
              <h2>{subject.name}</h2>
              <button className="delete-btn" onClick={() => deleteSubject(subject.id)}>
                ❌ Delete Subject
              </button>
            </div>

            {/* Add Topic */}
            <div className="add-topic">
              <input
                type="text"
                placeholder="Enter topic name"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
              />
              <input
                type="number"
                placeholder="Time block (in minutes)"
                value={timeBlock}
                onChange={(e) => setTimeBlock(e.target.value)}
              />
              <button onClick={() => addTopic(subject.id)}>Add Topic</button>
            </div>

            {/* Topics */}
            <ul>
              {subject.topics.map((topic) => (
                <li key={topic.id} className={topic.completed ? "completed" : ""}>
                  <span>
                    {topic.name} -{" "}
                    {topic.remaining > 0 ? formatTime(topic.remaining) : "⏰ Time's up!"}
                  </span>
                  <div>
                    <button onClick={() => toggleComplete(subject.id, topic.id)}>
                      {topic.completed ? "✅ Undo" : "✔ Complete"}
                    </button>
                    <button onClick={() => deleteTopic(subject.id, topic.id)}>🗑 Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyScheduling;

