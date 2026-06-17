export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number | string;
  name: string;
  completed: boolean;
  priority: Priority;
}

export interface TaskContextType {
  tasks: Task[];
  editedTask: Task | null;
  addTask: (task: Task) => void;
  editTask: (task: Task) => void;
  deleteTask: (id: string | number) => void;
  markAsComplete: (id: number | string) => void;
}
