// src/components/ScheduleList.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function ScheduleList() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSchedules = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/schedule");
      setSchedules(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error fetching schedules");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this schedule?")) return;
    try {
      await api.delete(`/schedule/${id}`);
      setSchedules((s) => s.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  if (loading) return <p>Loading schedules...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!schedules.length) return <p>No schedules yet.</p>;

  return (
    <div>
      <h3>Your Schedules</h3>
      <ul>
        {schedules.map((s) => (
          <li key={s._id} style={{ border: "1px solid #ddd", padding: 8, marginBottom: 8 }}>
            <strong>{s.subject || s.title}</strong> — {s.date} {s.startTime ? `(${s.startTime} - ${s.endTime})` : ""}
            <div>{s.notes || s.description}</div>
            <button onClick={() => handleDelete(s._id)} style={{ marginTop: 8 }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
