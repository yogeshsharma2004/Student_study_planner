
import express from "express";
import Schedule from "../models/Schedule.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Create Schedule
router.post("/", auth, async (req, res) => {
  const { title, date } = req.body;
  try {
    const newSchedule = new Schedule({
      title,
      date,
      user: req.user.id
    });
    const schedule = await newSchedule.save();
    res.json(schedule);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});


router.get("/", auth, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user.id });
    res.json(schedules);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

export default router;


