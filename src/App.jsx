import React, { Component } from "react";
import AddRoutineForm from "./components/AddRoutineForm";
import UserList from "./components/UserList";
import "./App.css";

class App extends Component {
  state = {
    users: [
      { id: "user1", name: "Titan" },
      { id: "user2", name: "Alex" },
    ],
    routines: [],
  };

  addRoutine = (userId, routineName) => {
    const newRoutine = {
      id: Date.now(),
      userId,
      name: routineName,
      done: false,
    };
    this.setState({ routines: [...this.state.routines, newRoutine] });
  };

  toggleRoutine = (routineId) => {
    this.setState((prev) => ({
      routines: prev.routines.map((r) =>
        r.id === routineId ? { ...r, done: !r.done } : r
      ),
    }));
  };

  deleteRoutine = (routineId) => {
    this.setState((prev) => ({
      routines: prev.routines.filter((r) => r.id !== routineId),
    }));
  };

  render() {
    return (
      <div className="app">
        <div className="banner">
          <h1 className="banner-title">
            DAILY <br />
            HABITS <br />
            TRACKER
          </h1>
        </div>

        <AddRoutineForm users={this.state.users} onAddRoutine={this.addRoutine} />

        <UserList
          users={this.state.users}
          routines={this.state.routines}
          onToggle={this.toggleRoutine}
          onDelete={this.deleteRoutine}
        />
      </div>
    );
  }
}

export default App;
