import React, { useState, useEffect } from "react";
import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [theme, setTheme] = useState("dark");

  // Ye ensure karega ke body par theme class lage
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  const addTask = () => {
    if (input.trim() === "") {
      alert("Please enter a task.");
      return;
    }
    const now = new Date();
    const newTask = {
      id: Date.now(),
      text: input.trim().toUpperCase(),
      date: now.toLocaleDateString() + " " + now.toLocaleTimeString(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const editTask = (id) => {
    const newText = prompt(
      "Edit your task:",
      tasks.find((t) => t.id === id).text
    );
    if (newText && newText.trim() !== "") {
      setTasks(
        tasks.map((t) =>
          t.id === id ? { ...t, text: newText.trim().toUpperCase() } : t
        )
      );
    }
  };

  const completeTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: true } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light-mode" : "dark");
  };

  return (
    <>
      {/* Toggle Theme Button */}
      <button className="theme-toggle" onClick={toggleTheme}>
        <i className="fas fa-adjust"></i>
      </button>

      <div id="todo-app">
        {/* Status Bar */}
        <div className="status-bar">
          <div>Pending: {pendingCount}</div>
          <div>Completed: {completedCount}</div>
        </div>

        {/* Heading */}
        <h2>Modern To-Do List</h2>

        {/* Input */}
        <div className="input-container">
          <input
            id="task-input"
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="add-btn" onClick={addTask}>
            <i className="fas fa-plus"></i> Add
          </button>
        </div>

        {/* Task List */}
        <ul id="task-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={task.completed ? "completed" : ""}
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              <div className="details">
                <span>{task.text}</span>
                <div className="btn-group">
                  <button className="edit-btn" onClick={() => editTask(task.id)}>
                    <i className="fas fa-edit"></i>
                  </button>
                  <button
                    className="done-btn"
                    onClick={() => completeTask(task.id)}
                    disabled={task.completed}
                  >
                    <i className="fas fa-check-circle"></i>
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              </div>
              <div className="status">Date: {task.date}</div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
