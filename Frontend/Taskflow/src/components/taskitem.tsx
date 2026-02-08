import React from "react";
import type { Task, TaskStatus } from "../Types/Task";

interface TaskItemProps {
  task: Task;
  onStatusChange: (id: number, status: TaskStatus) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange, onDelete }) => {
  const today = new Date();
  const isOverdue = task.dueDate && new Date(task.dueDate) < today && task.status !== "DONE";

  const getPriorityColor = () => {
    switch (task.priority) {
      case "HIGH": return "#e74c3c"; // red
      case "MEDIUM": return "#f39c12"; // orange
      case "LOW": return "#2ecc71"; // green
      default: return "#bdc3c7"; // grey
    }
  }

  return (
    <div className={`task-item ${task.status.toLowerCase()}`} style={{ borderLeft: `5px solid ${getPriorityColor()}` }}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>

      {/* Priority & Due Date */}
      <p>
        Priority: <strong style={{ color: getPriorityColor() }}>{task.priority}</strong>  
        {task.dueDate && (
          <> | Due: <span style={{ color: isOverdue ? "red" : "black" }}>{task.dueDate}</span></>
        )}
        {isOverdue && <span style={{ color: "red", fontWeight: "bold" }}> ⚠ Overdue</span>}
      </p>

      {/* Status Section */}
      {task.status !== "DONE" ? (
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      ) : (
        <p className="completed-text">Status: Completed ✅</p>
      )}

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
};

export default TaskItem;