import Schedule from "../models/schedule.js";

// Create a schedule
export const createSchedule = async (req, res) => {
  try {
    const newSchedule = new Schedule({
      userId: req.user.id,
      title: req.body.title,
      date: req.body.date,
      time: req.body.time,
      description: req.body.description
    });
    await newSchedule.save();
    res.status(201).json(newSchedule);
  } catch (err) {
    res.status(500).json({ message: "Error creating schedule", error: err.message });
  }
};

// Get schedules for logged-in user
export const getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find({ userId: req.user.id });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: "Error fetching schedules", error: err.message });
  }
};

// Delete a schedule
export const deleteSchedule = async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: "Schedule deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting schedule", error: err.message });
  }
};
