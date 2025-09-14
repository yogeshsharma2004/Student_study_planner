import React, { useState } from "react";
import "../TaskManagement.css";

const TaskManagement = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    recurrence: "None",
  });
  const [editIndex, setEditIndex] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  // Add or Update Task
  const handleAddTask = () => {
    if (!newTask.title.trim()) return alert("Task title is required!");

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = newTask;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { ...newTask, completed: false }]);
    }

    setNewTask({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
      recurrence: "None",
    });
  };

  // Edit Task
  const handleEdit = (index) => {
    setNewTask(tasks[index]);
    setEditIndex(index);
  };

  // Delete Task
  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Mark as Completed
  const handleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  // Check if task is overdue
  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="task-management-container">
      <header className="task-header">
        <h1>✅ Task Management</h1>
        <p>Organize your tasks, set deadlines, and boost productivity.</p>
      </header>

      {/* Add Task Form */}
      <section className="task-form">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={newTask.title}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Task Description"
          value={newTask.description}
          onChange={handleChange}
        ></textarea>
        <input
          type="date"
          name="dueDate"
          value={newTask.dueDate}
          onChange={handleChange}
        />
        <select name="priority" value={newTask.priority} onChange={handleChange}>
          <option value="High">🔥 High</option>
          <option value="Medium">⚡ Medium</option>
          <option value="Low">🌱 Low</option>
        </select>
        <select
          name="recurrence"
          value={newTask.recurrence}
          onChange={handleChange}
        >
          <option value="None">No Recurrence</option>
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
        </select>
        <button onClick={handleAddTask}>
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </section>

      {/* Task List */}
      <section className="task-list">
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks added yet.</p>
        ) : (
          tasks.map((task, index) => (
            <div
              key={index}
              className={`task-card ${task.completed ? "completed" : ""}`}
            >
              <div className="task-info">
                <h3>
                  {task.title}{" "}
                  {isOverdue(task.dueDate) && !task.completed && (
                    <span className="overdue">⚠ Overdue</span>
                  )}
                </h3>
                <p>{task.description}</p>
                {task.dueDate && <p>📅 Due: {task.dueDate}</p>}
                <p className={`priority ${task.priority.toLowerCase()}`}>
                  Priority: {task.priority}
                </p>
                {task.recurrence !== "None" && (
                  <p>🔁 Repeats: {task.recurrence}</p>
                )}
              </div>
              <div className="task-actions">
                <button onClick={() => handleComplete(index)}>
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default TaskManagement;
