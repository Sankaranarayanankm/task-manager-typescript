import React, { useContext, useEffect, useState } from "react";
import { TaskContext } from "../context/TastContextProvider";
import { type Priority, type Task } from "../types/task";

const TaskList = () => {
  const taskCtx = useContext(TaskContext);
  const [search, setSearch] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [filterPriority, setFilterPriority] = useState<string>("low");
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const { tasks, markAsComplete, deleteTask, editTask } = taskCtx;
  useEffect(() => {
    setFilteredTasks(tasks);
  }, [tasks]);
  const handleFilterStatus = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const select = e.target.value;
    setStatus(select);
    let updated: Task[] = [];
    if (select == "completed") {
      updated = tasks.filter((item) => item.completed);
    } else if (select == "not-completed") {
      updated = tasks.filter((item) => !item.completed);
    } else {
      updated = tasks;
    }
    setFilteredTasks(updated);
  };
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.trim().toLowerCase();
    setSearch(term);
    const updated = tasks.filter((item) =>
      item.name
        .split(" ")
        .some((val) => val.toLocaleLowerCase().startsWith(term)),
    );
    console.log(updated);
    setFilteredTasks(updated);
  };
  const titleCase = (title: string): string => {
    let first = title[0].toUpperCase();
    let last = title.slice(1);
    return first + last;
  };
  const handleFilterPriority = (priority: string) => {
    setFilterPriority(priority);
    console.log(priority);
    let updated: Task[] = [];
    if (priority == "") {
      updated = tasks;
    } else updated = tasks.filter((item) => item.priority == priority);
    setFilteredTasks(updated);
  };
  // console.log(status);
  return (
    <div className="task-list">
      <h2 className="title">Task List</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={handleSearch}
          className="input"
        />

        <select
          value={filterPriority}
          onChange={(e) => handleFilterPriority(e.target.value)}
          className="select"
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <select value={status} onChange={handleFilterStatus} className="select">
          <option value="">All Status</option>
          <option value="completed">Completed</option>
          <option value="not-completed">Pending</option>
        </select>
      </div>

      {/* Task List */}
      <div className="task-container">
        {filteredTasks.map((item) => (
          <div key={item.id} className="task-card">
            <div className="task-left">
              <p className="task-name">{titleCase(item.name)}</p>

              <div className="badges">
                <span className={`badge ${item.priority}`}>
                  {item.priority}
                </span>

                <span
                  className={`badge ${item.completed ? "done" : "pending"}`}
                >
                  {item.completed ? "Completed" : "Pending"}
                </span>
              </div>
            </div>

            <div className="task-actions">
              <button
                onClick={() => markAsComplete(item.id)}
                className="btn complete"
              >
                {item.completed ? "✓ Done" : "Mark Done"}
              </button>

              <button onClick={() => editTask(item)} className="btn edit">
                Edit
              </button>

              <button
                onClick={() => deleteTask(item.id)}
                className="btn delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
