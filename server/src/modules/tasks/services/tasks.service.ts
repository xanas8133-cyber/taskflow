import prisma from "../../../lib/prisma";

type CreateTaskData = {
  title: string;
  description?: string;
  priority?: string;
  dueDate?: Date;
};

type UpdateTaskData = {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: string;
  dueDate?: Date;
};

export const getAllTasks = async (userId: string) => {
  return prisma.task.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getTodayTasks = async (userId: string) => {
  const startOfDay = new Date();

  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();

  endOfDay.setHours(23, 59, 59, 999);

  return prisma.task.findMany({
    where: {
      userId,
      dueDate: {
        gte: startOfDay,
        lte: endOfDay,
      },
    },
    orderBy: {
      dueDate: "asc",
    },
  });
};

export const createTask = async (
  userId: string,
  data: CreateTaskData
) => {
  return prisma.task.create({
    data: {
      ...data,
      userId,
    },
  });
};

export const updateTask = async (
  taskId: string,
  userId: string,
  data: UpdateTaskData
) => {
  return prisma.task.updateMany({
    where: {
      id: taskId,
      userId,
    },
    data,
  });
};

export const deleteTask = async (
  taskId: string,
  userId: string
) => {
  return prisma.task.deleteMany({
    where: {
      id: taskId,
      userId,
    },
  });
};