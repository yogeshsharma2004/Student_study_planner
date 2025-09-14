// import mongoose from "mongoose";

// const scheduleSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User", // This should match your user model name
//       required: true
//     },
//     title: {
//       type: String,
//       required: true,
//       trim: true
//     },
//     description: {
//       type: String,
//       trim: true
//     },
//     date: {
//       type: Date,
//       required: true
//     },
//     startTime: {
//       type: String,
//       required: true
//     },
//     endTime: {
//       type: String,
//       required: true
//     },
//     subject: {
//       type: String,
//       trim: true
//     },
//     priority: {
//       type: String,
//       enum: ["low", "medium", "high"],
//       default: "medium"
//     }
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Schedule", scheduleSchema);
import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
});

export default mongoose.model("Schedule", scheduleSchema);


