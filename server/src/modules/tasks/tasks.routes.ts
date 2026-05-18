import { Router } from "express";

import {
  getTasks,
  getTodayTasksController,
  createTaskController,
  updateTaskController,
  deleteTaskController,
} from "./controllers/tasks.controller";

import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getTasks);

router.get(
  "/today",
  getTodayTasksController
);

router.post(
  "/",
  createTaskController
);

router.patch(
  "/:id",
  updateTaskController
);

router.delete(
  "/:id",
  deleteTaskController
);

export default router;