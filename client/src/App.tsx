import { useEffect, useState } from "react";

import {
  createTask,
  deleteTask,
  getTasks,
  getTodayTasks,
  updateTask,
} from "./api/tasks.api";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import AuthForm from "./components/AuthForm";

import type { CreateTaskData, Task } from "./types/task";
import type { User } from "./types/auth";

type FilterType = "all" | "today";

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [filter, setFilter] =
    useState<FilterType>("all");

  const [loading, setLoading] =
    useState(false);

  const [user, setUser] =
    useState<User | null>(null);

  useEffect(() => {
    const savedUser =
      localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const loadTasks = async () => {
    setLoading(true);

    try {
      const data =
        filter === "today"
          ? await getTodayTasks()
          : await getTasks();

      setTasks(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (
    data: CreateTaskData
  ) => {
    await createTask(data);

    await loadTasks();
  };

  const handleToggleComplete =
    async (task: Task) => {
      await updateTask(task.id, {
        completed: !task.completed,
      });

      await loadTasks();
    };

  const handleDeleteTask = async (
    id: string
  ) => {
    await deleteTask(id);

    await loadTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    setUser(null);

    setTasks([]);
  };

  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [filter, user]);

  if (!user) {
    return (
      <AuthForm
        onAuthSuccess={setUser}
      />
    );
  }

  return (
    <main className="app">
      <section className="sidebar">
        <h1>TaskFlow</h1>

        <p>
          Welcome, {user.name}
        </p>

        <div className="filters">
          <button
            className={
              filter === "all"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("all")
            }
          >
            All Tasks
          </button>

          <button
            className={
              filter === "today"
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter("today")
            }
          >
            Today
          </button>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </section>

      <section className="content">
        <div className="content-header">
          <h2>
            {filter === "today"
              ? "Today Tasks"
              : "All Tasks"}
          </h2>
        </div>

        <TaskForm
          onCreateTask={
            handleCreateTask
          }
        />

        {loading ? (
          <p className="empty-message">
            Loading...
          </p>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleComplete={
              handleToggleComplete
            }
            onDeleteTask={
              handleDeleteTask
            }
          />
        )}
      </section>
    </main>
  );
};

export default App;