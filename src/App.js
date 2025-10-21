import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import { useDispatch } from "react-redux";
import { setFilter } from "./redux/todoSlice";

function App() {
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📝 Redux To-Do App</h1>
      <AddTask />

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button onClick={() => dispatch(setFilter("not"))}>Not Done</button>
      </div>

      <ListTask />
    </div>
  );
}

export default App;
