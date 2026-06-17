import React, { createContext, useEffect, useState } from "react";
import type { TaskContextType, Task } from "../types/task";

export const TaskContext = createContext<TaskContextType>({
  tasks: [],
  editedTask: null,
  markAsComplete: (id: number | string): void => {},
  addTask: (task: Task): void => {},
  editTask: (task: Task): void => {},
  deleteTask: (id: string | number): void => {},
});
const TastContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");

    return stored ? JSON.parse(stored) : [];
  });
  const [editedTask, setEditedTask] = useState<Task | null>(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const markAsComplete = (id: number | string): void => {
    const index = tasks.findIndex((item) => item.id == id);
    if (index == -1) return;
    const updatedTasks = [...tasks];
    updatedTasks[index] = {
      ...updatedTasks[index],
      completed: true,
    };
    setTasks(updatedTasks);
  };
  const addTask = (task: Task): void => {
    setTasks((prev) => [...prev, task]);
    setEditedTask(null);
  };
  const editTask = (task: Task): void => {
    setEditedTask(task);
    const updated = tasks.filter((item) => item.id !== task.id);
    setTasks(updated);
  };
  const deleteTask = (id: string | number) => {
    const updated = tasks.filter((item) => item.id !== id);
    setTasks(updated);
  };

  const value = {
    tasks,
    editedTask,
    markAsComplete,
    addTask,
    editTask,
    deleteTask,
  };
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export default TastContextProvider;
