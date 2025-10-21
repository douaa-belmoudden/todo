import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleDone, editTask } from "../redux/todoSlice";

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleEdit = () => {
    if (isEditing && newDescription.trim() !== "") {
      dispatch(editTask({ id: task.id, newDescription }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        width: "300px",
        padding: "10px",
        margin: "10px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {isEditing ? (
        <input
          type="text"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          style={{ flexGrow: 1, marginRight: "10px" }}
        />
      ) : (
        <span
          style={{
            textDecoration: task.isDone ? "line-through" : "none",
            flexGrow: 1,
          }}
        >
          {task.description}
        </span>
      )}

      <button onClick={() => dispatch(toggleDone(task.id))}>
        {task.isDone ? "Undo" : "Done"}
      </button>

      <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
    </div>
  );
}

export default Task;
