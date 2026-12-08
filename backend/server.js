import express from "express";
import "dotenv/config";

// Express app
const app = express();
const port = process.env.PORT;

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the app!" });
});

// Listen for requests
app.listen(port, () => {
  console.log(`Listening on port http://localhost:${port}`);
});
