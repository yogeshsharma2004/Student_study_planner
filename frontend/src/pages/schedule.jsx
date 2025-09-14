import { useState, useEffect } from "react";
import API from "../services/api";

export default function Schedules() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [schedules, setSchedules] = useState([]);

  const fetchSchedules = async () => {
    try {
      const res = await API.get("/schedules");
      setSchedules(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const createSchedule = async () => {
    try {
      await API.post("/schedules", { title, date });
      fetchSchedules();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <div>
      <h2>Schedules</h2>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <button onClick={createSchedule}>Add Schedule</button>
      <ul>
        {schedules.map((s) => (
          <li key={s._id}>{s.title} - {new Date(s.date).toDateString()}</li>
        ))}
      </ul>
    </div>
  );
}
