import React from "react";
import "./App.css";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

const App = () => {
  return (
    <>
      <AddTaskForm />
      <TaskList />
    </>
  );
};

export default App;
