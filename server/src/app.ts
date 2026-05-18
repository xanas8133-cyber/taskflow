import express from "express";
import cors from "cors";

import taskRoutes from "./modules/tasks/tasks.routes";
import authRoutes from "./modules/auth/routes/auth.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/tasks", taskRoutes);

app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API is running",
  });
});

export default app;