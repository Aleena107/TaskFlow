import type { Task, TaskStatus } from "../Types/Task";

const BASE_URL = "http://localhost:8080/api/tasks";

export const fetchTasks = async (): Promise<Task[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
};

export const createTask = async (task: Omit<Task, "id">) => {

  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
};

export const updateTaskStatus = async (
  id: number,
  status: TaskStatus
): Promise<void> => {
  const res = await fetch(`${BASE_URL}/${id}?status=${status}`, {
    method: "PUT",
  });
  if (!res.ok) throw new Error("Failed to update task");
};

export const deleteTaskApi = async (id: number): Promise<void> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete task");
};
