import express from "express";
import Log from "../Model/LogSchema.js";
import Skill from "../Model/SkillSchema.js";

const router = express.Router();

// ✅ Add log + update skill level
router.post("/", async (req, res) => {
  try {
    const { userId, skillId, reflection, progress } = req.body;

    const log = await Log.create({ userId, skillId, reflection, progress });

    const skill = await Skill.findById(skillId);
    if (skill) {
      skill.level = Math.min(skill.level + progress, skill.targetLevel);
      await skill.save();
    }

    const logs = await Log.find({ userId, skillId }).sort({ createdAt: -1 });

    res.json({ message: "Log added", log, updatedSkill: skill, logs });
  } catch {
    res.status(500).json({ message: "Error adding log" });
  }
});

// ✅ Get logs for user
router.get("/:userId", async (req, res) => {
  try {
    const logs = await Log.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json(logs);
  } catch {
    res.status(500).json({ message: "Error fetching logs" });
  }
});

// ✅ Delete log (skill level stays same)
router.delete("/:id", async (req, res) => {
  try {
    await Log.findByIdAndDelete(req.params.id);
    res.json({ message: "Log deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting log" });
  }
});

export default router;
