import express from "express";
import Skill from "../Model/SkillSchema.js";

const router = express.Router();

// ✅ Create skill
router.post("/", async (req, res) => {
  try {
    const { userId, name, category, description, level, targetLevel } = req.body;

    if (!userId || !name || !category)
      return res.status(400).json({ message: "Please fill all required fields" });

    const exists = await Skill.findOne({ userId, name: { $regex: `^${name}$`, $options: "i" } });
    if (exists) return res.status(409).json({ message: "Skill already added" });

    const skill = await Skill.create({
      userId, name, category, description, level, targetLevel
    });

    res.status(201).json({ message: "Skill created", skill });
  } catch (err) {
    res.status(500).json({ message: "Error creating skill", err });
  }
});

// ✅ Get all skills
router.get("/:userId", async (req, res) => {
  try {
    const skills = await Skill.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(skills);
  } catch {
    res.status(500).json({ message: "Error fetching skills" });
  }
});

// ✅ Delete skill
router.delete("/:id", async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Skill deleted" });
  } catch {
    res.status(500).json({ message: "Error deleting skill" });
  }
});

export default router;
