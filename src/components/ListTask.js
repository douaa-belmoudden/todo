import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state.todo);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {filteredTasks.length ? (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      ) : (
        <p>No tasks found.</p>
      )}
    </div>
  );
}

export default ListTask;
