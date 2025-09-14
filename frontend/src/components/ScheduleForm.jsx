// // src/components/ScheduleForm.jsx
import React, { useState } from "react";
import api from "../services/api";

export default function ScheduleForm({ onCreated }) {
  const [form, setForm] = useState({
    subject: "",
    date: "",
    startTime: "",
    endTime: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.subject || !form.date || !form.startTime || !form.endTime) {
      setError("Please fill subject, date, start & end time.");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/schedules", form); // baseURL includes /api
      setForm({ subject: "", date: "", startTime: "", endTime: "", notes: "" });
      setLoading(false);
      if (onCreated) onCreated(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error creating schedule");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <h3>Create Study Schedule</h3>
      <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} /><br/>
      <input name="date" type="date" value={form.date} onChange={handleChange} /><br/>
      <input name="startTime" placeholder="Start time (e.g. 10:00)" value={form.startTime} onChange={handleChange} /><br/>
      <input name="endTime" placeholder="End time (e.g. 11:30)" value={form.endTime} onChange={handleChange} /><br/>
      <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} /><br/>
      <button type="submit" disabled={loading}>{loading ? "Saving..." : "Add Schedule"}</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

// import React, { useState } from "react";
// import API from "../services/api";

// const ScheduleForm = () => {
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     date: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // ✅ Changed '/schedules' → '/schedule'
//       await API.post("/schedule", formData);
//       alert("Schedule created successfully");
//       setFormData({ title: "", description: "", date: "" });
//     } catch (error) {
//       console.error("Error creating schedule:", error);
//       alert("Failed to create schedule");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         name="title"
//         placeholder="Title"
//         value={formData.title}
//         onChange={handleChange}
//       />
//       <input
//         type="text"
//         name="description"
//         placeholder="Description"
//         value={formData.description}
//         onChange={handleChange}
//       />
//       <input
//         type="date"
//         name="date"
//         value={formData.date}
//         onChange={handleChange}
//       />
//       <button type="submit">Add Schedule</button>
//     </form>
//   );
// };



