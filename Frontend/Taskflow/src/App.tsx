import React, { useEffect, useState } from "react";
import type { Task, TaskStatus } from "./Types/Task";
import TaskForm from "./components/taskform";
import TaskList from "./components/tasklist";
import {
  fetchTasks,
  createTask,
  updateTaskStatus,
  deleteTaskApi,
} from "./api/taskApi.ts";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      setError("Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (task: Task) => {
    try {
      const saved = await createTask(task);
      setTasks(prev => [...prev, saved]);
    } catch {
      setError("Failed to add task.");
    }
  };

  const changeStatus = async (id: number, status: TaskStatus) => {
    try {
      await updateTaskStatus(id, status);
      setTasks(prev =>
        prev.map(task =>
          task.id === id ? { ...task, status } : task
        )
      );
    } catch {
      setError("Failed to update task.");
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await deleteTaskApi(id);
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch {
      setError("Failed to delete task.");
    }
  };

  const activeTasks = tasks.filter(t => t.status !== "DONE");
  const completedTasks = tasks.filter(t => t.status === "DONE");

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="page"> 
    <div className="app">
      <h1>TaskFlow</h1>

      <TaskForm onAddTask={addTask} />

      <h2>Active Tasks</h2>
      {activeTasks.length === 0 ? (
        <p>No active tasks. You’re all caught up.</p>
      ) : (
        <TaskList
          tasks={activeTasks}
          onStatusChange={changeStatus}
          onDelete={deleteTask}
        />
      )}

      <h2>Completed Tasks</h2>
      {completedTasks.length === 0 ? (
        <p>No completed tasks yet.</p>
      ) : (
        <TaskList
          tasks={completedTasks}
          onStatusChange={changeStatus}
          onDelete={deleteTask}
        />
      )}
    </div>
    </div>
  );
};

export default App;
