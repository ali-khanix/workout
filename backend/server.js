import express from "express";
import "dotenv/config";

import workoutsRoute from "./routes/workouts.route.js";

// Express app
const app = express();
const port = process.env.PORT;

// Middlewares
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// Routes
app.use("/api/workouts", workoutsRoute);

// Listen for requests
app.listen(port, () => {
  console.log(`Listening on port http://localhost:${port}`);
});
