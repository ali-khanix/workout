import express from "express";

const router = express.Router();

// GET all workouts
router.get("/", (req, res) => {
  res.json({ message: "GET all workouts" });
});

// GET a single workout
router.get("/:id", (req, res) => {
  res.json({ message: "GET a single workout" });
});

// POST a new workouts
router.post("/", (req, res) => {
  res.json({ message: "POST a new workout" });
});

// DELETE a new workout
router.delete("/:id", (req, res) => {
  res.json({ message: "DELETE a workout" });
});

// DELETE a new workout
router.patch("/:id", (req, res) => {
  res.json({ message: "UPDATE a new workout" });
});

export default router;
