import React, { useContext, useEffect, useState } from "react";
import type { Priority, Task } from "../types/task";
import { TaskContext } from "../context/TastContextProvider";

const AddTaskForm = () => {
  const [name, setName] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("low");
  const taskCtx = useContext(TaskContext);
  const { editedTask, addTask } = taskCtx;

  useEffect(() => {
    if (editedTask) {
      setName(editedTask.name);
      setPriority(editedTask.priority);
    }
  }, [editedTask]);
  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const obj: Task = {
      id: Date.now(),
      name,
      priority,
      completed: false,
    };
    addTask(obj);
    // console.log(obj);
    setName("");
    setPriority("low");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h1>Task Manager</h1>

      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your task..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTaskForm;
