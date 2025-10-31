import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  userId: {
    type: String, 
    required: true,
  },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  description: { type: String, default: "", trim: true },
  level: { type: Number, min: 0, max: 10, default: 0 },
  targetLevel: { type: Number, min: 1, max: 10, default: 10 },

  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Skill", skillSchema);
