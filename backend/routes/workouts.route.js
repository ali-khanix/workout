import express from "express";
import Workout from "../models/workout.model.js";
import {
  deleteSingleWorkout,
  getAllWorkouts,
  getSingleWorkout,
  postNewWorkout,
  updateSingleWorkout,
} from "../controllers/workout.controller.js";

const router = express.Router();

// GET all workouts
router.get("/", getAllWorkouts);

// GET a single workout
router.get("/:id", getSingleWorkout);

// POST a new workouts
router.post("/", postNewWorkout);

// DELETE a new workout
router.delete("/:id", deleteSingleWorkout);

// DELETE a new workout
router.patch("/:id", updateSingleWorkout);

export default router;
