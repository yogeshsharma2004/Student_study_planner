import express from "express";
import StudySchedule from "../models/studySchedule.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Create a schedule
router.post("/", auth, async (req, res) => {
  try {
    const { subject, topic, startTime, endTime } = req.body;
    const schedule = new StudySchedule({
      user: req.user.id,
      subject,
      topic,
      startTime,
      endTime
    });
    await schedule.save();
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all schedules for logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const schedules = await StudySchedule.find({ user: req.user.id });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
