import type { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
  onToggleComplete: (task: Task) => Promise<void>;
  onDeleteTask: (id: string) => Promise<void>;
};

const TaskItem = ({
  task,
  onToggleComplete,
  onDeleteTask,
}: TaskItemProps) => {
  return (
    <div
      className={`task-item ${
        task.completed ? "completed" : ""
      }`}
    >
      <div className="task-content">
        <h3>{task.title}</h3>

        {task.description && (
          <p>{task.description}</p>
        )}

        <div className="task-meta">
          <span
            className={`priority ${task.priority}`}
          >
            {task.priority}
          </span>

          {task.dueDate && (
            <span>
              {new Date(
                task.dueDate
              ).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button
          onClick={() =>
            onToggleComplete(task)
          }
        >
          {task.completed
            ? "Undo"
            : "Done"}
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            onDeleteTask(task.id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;