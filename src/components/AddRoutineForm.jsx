import React, { useState } from "react";
import "./AddRoutineForm.css";

const AddRoutineForm = ({ users, onAddRoutine }) => {
  const [routineName, setRoutineName] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(
    users.length > 0 ? users[0].id : ""
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!routineName.trim()) return;
    onAddRoutine(selectedUserId, routineName);
    setRoutineName("");
  };

  const handleFilter = () => {
    alert(`Filtering routines for user: ${selectedUserId}`);
  };

  return (
    <div className="add-routine-form">
      <select
        value={selectedUserId}
        onChange={(e) => setSelectedUserId(e.target.value)}
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Routine Name"
        value={routineName}
        onChange={(e) => setRoutineName(e.target.value)}
      />

      <div className="buttons">
        <button onClick={handleAdd}>Add Routine</button>
        <button onClick={handleFilter}>Filter</button>
      </div>
    </div>
  );
};

export default AddRoutineForm;
