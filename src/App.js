import React from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img
          src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
          alt="todo icon"
          className="App-logo"
        />
        <h1>ToDo App <span>(Redux)</span></h1>
      </header>

      <main className="App-body">
        <AddTask />
        <ListTask />
      </main>
    </div>
  );
}

export default App;
