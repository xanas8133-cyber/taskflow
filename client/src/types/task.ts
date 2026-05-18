export type Task = {
  id: string;
  title: string;
  description?: string | null;
  completed: boolean;
  priority: string;
  dueDate?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateTaskData = {
  title: string;
  description?: string;
  priority: string;
  dueDate?: string;
};

export type UpdateTaskData = {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: string;
  dueDate?: string;
};