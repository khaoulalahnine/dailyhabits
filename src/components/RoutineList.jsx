import React from "react";
import RoutineCard from "./RoutineCard";

const RoutineList = ({ routines, onToggle, onDelete }) => {
  if (routines.length === 0) {
    return <p>No routines yet.</p>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {routines.map((routine) => (
        <RoutineCard
          key={routine.id}
          routine={routine}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default RoutineList;
