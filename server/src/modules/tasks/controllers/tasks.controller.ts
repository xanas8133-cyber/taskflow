import { Response } from "express";
import {
  getAllTasks,
  getTodayTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/tasks.service";
import { AuthRequest } from "../../../middlewares/auth.middleware";

export const getTasks = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const tasks = await getAllTasks(req.userId as string);

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get tasks",
    });
  }
};

export const getTodayTasksController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const tasks = await getTodayTasks(req.userId as string);

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get today tasks",
    });
  }
};

export const createTaskController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    const task = await createTask(req.userId as string, {
      title,
      description,
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create task",
    });
  }
};

export const updateTaskController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const id = String(req.params.id);
    const { title, description, completed, priority, dueDate } = req.body;

    await updateTask(id, req.userId as string, {
      title,
      description,
      completed,
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    return res.status(200).json({
      message: "Task updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update task",
    });
  }
};

export const deleteTaskController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const id = String(req.params.id);

    await deleteTask(id, req.userId as string);

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete task",
    });
  }
};