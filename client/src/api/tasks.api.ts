import axios from "axios";
import type { CreateTaskData, Task, UpdateTaskData } from "../types/task";

const API_URL = "http://localhost:5000/tasks";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getTasks = async (): Promise<Task[]> => {
  const response = await axios.get<Task[]>(API_URL, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

export const getTodayTasks = async (): Promise<Task[]> => {
  const response = await axios.get<Task[]>(`${API_URL}/today`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

export const createTask = async (data: CreateTaskData): Promise<Task> => {
  const response = await axios.post<Task>(API_URL, data, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

export const updateTask = async (
  id: string,
  data: UpdateTaskData
): Promise<unknown> => {
  const response = await axios.patch(`${API_URL}/${id}`, data, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

export const deleteTask = async (id: string): Promise<unknown> => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};