import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import { db } from "./db/client";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Test Route
app.get("/ping", (req, res) => {
  res.json({ message: "Backend is running and DB connected!" });
});

// Auth Routes
app.use("/auth", authRoutes);

// User Routes später
// app.use("/users", userRoutes);

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
