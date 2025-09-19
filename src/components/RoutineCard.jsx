import React from "react";

const RoutineCard = ({ routine, onToggle, onDelete }) => {
  return (
    <div
      style={{
        background: routine.done ? "#d4ffd4" : "#f7f7f7",
        borderRadius: "8px",
        padding: "10px 15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      }}
    >
      <span style={{ textDecoration: routine.done ? "line-through" : "none" }}>
        {routine.name}
      </span>
      <div style={{ display: "flex", gap: "8px" }}>
        <button
          style={{
            background: routine.done ? "#888" : "green",
            color: "#fff",
            border: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
          onClick={() => onToggle(routine.id)}
        >
          {routine.done ? "Undo" : "Done"}
        </button>
        <button
          style={{
            background: "crimson",
            color: "#fff",
            border: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
          onClick={() => onDelete(routine.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default RoutineCard;
