// Import packages
import express from "express";
import mongoose from "mongoose";
import "dotenv/config";

// Import routes
import workoutsRoute from "./routes/workouts.route.js";

// Express app
const app = express();
const port = process.env.PORT;

// Middlewares
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// Routes
app.use("/api/workouts", workoutsRoute);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    // Listen for requests
    app.listen(port, () => {
      console.log(
        `Connceted to mongodb & Listening on port http://localhost:${port}`,
      );
    });
  })
  .catch((err) => console.log(err));
