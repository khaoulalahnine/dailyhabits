import React from "react";
import RoutineList from "./RoutineList";

const UserCard = ({ user, routines, onToggle, onDelete }) => {
  const completed = routines.filter((r) => r.done).length;
  const progress = routines.length
    ? Math.round((completed / routines.length) * 100)
    : 0;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "8px" }}>{user.name}</h2>
      <p style={{ marginBottom: "15px" }}>Progress: {progress}%</p>
      <RoutineList
        routines={routines}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </div>
  );
};

export default UserCard;
