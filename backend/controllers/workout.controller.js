import Workout from "../models/workout.model.js";

export const getAllWorkouts = async (req, res) => {
  const allWorkouts = await Workout.find();
  res.json(allWorkouts);
};

export const getSingleWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    const workout = await Workout.findById(id);

    if (!workout) {
      return res.status(400).json({
        message: "Workout not found",
      });
    }

    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({
      message: "Invalid workout ID",
    });
  }
};

export const postNewWorkout = async (req, res) => {
  const { title, load, reps } = req.body;

  //   Add doc to db
  try {
    const workout = await Workout.create({
      title,
      load,
      reps,
    });

    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteSingleWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    const workout = await Workout.findByIdAndDelete(id);
    if (!workout) {
      res.status(400).json({
        message: "Workout not found!",
      });
    }

    res.status(200).json({
      message: "Workout succesfully deleted",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid workout ID",
    });
  }
};

export const updateSingleWorkout = async (req, res) => {
  try {
    const { title, load, reps } = req.body;
    const { id } = req.params;
    const workout = await Workout.findByIdAndUpdate(id, {
      title,
      load,
      reps,
    });

    if (!workout) {
      res.status(400).json({ message: "Workout not found!" });
    }
    res.status(200).json({ message: "Workout updated!" });
  } catch (error) {
    res.status(400).json({
      message: "Invalid workout ID",
    });
  }
};
