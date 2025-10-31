import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  skillId: { type: mongoose.Schema.Types.ObjectId, ref: "Skill", required: true },
  reflection: { type: String, trim: true },
  progress: { type: Number, required: true, min: 0, max: 3 }, // XP style
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Log", logSchema);
