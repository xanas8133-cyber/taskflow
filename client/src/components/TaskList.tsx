import type { Task } from "../types/task";

import TaskItem from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onToggleComplete: (
    task: Task
  ) => Promise<void>;
  onDeleteTask: (
    id: string
  ) => Promise<void>;
};

const TaskList = ({
  tasks,
  onToggleComplete,
  onDeleteTask,
}: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <p className="empty-message">
        No tasks found.
      </p>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={
            onToggleComplete
          }
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
};

export default TaskList;