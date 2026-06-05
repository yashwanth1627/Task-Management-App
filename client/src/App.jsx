import "./App.css";
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h1>🚀 Task Manager Pro</h1>

      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <div className="stat-card total">
          <h3>Total</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="stat-card completed">
          <h3>Completed</h3>
          <h2>{completed}</h2>
        </div>

        <div className="stat-card pending">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>
      </div>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter Task"
        style={{
          padding: "10px",
          width: "70%",
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
        }}
      >
        Add Task
      </button>

      {tasks.map((t) => (
        <div
          key={t.id}
          style={{
            border: "1px solid gray",
            marginTop: "15px",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <h3
            style={{
              textDecoration: t.completed ? "line-through" : "none",
            }}
          >
            {t.text}
          </h3>

          <button onClick={() => toggleTask(t.id)}>
            {t.completed ? "Undo" : "Complete"}
          </button>

          <button
            onClick={() => deleteTask(t.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;