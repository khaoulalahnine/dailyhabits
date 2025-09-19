import React from "react";
import UserCard from "./UserCard";

const UserList = ({ users, routines, onToggle, onDelete }) => {
  return (
    <div style={{ width: "80%", maxWidth: "1000px", marginTop: "30px" }}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          routines={routines.filter((r) => r.userId === user.id)}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default UserList;
