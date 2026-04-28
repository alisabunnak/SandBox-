import { useState, useEffect } from "react";
import "./App.css";

const FILTERS = ["All", "Active", "Completed"];
const PRIORITIES = {
  high: { label: "High", color: "#ff4757" },
  medium: { label: "Medium", color: "#ffa502" },
  low: { label: "Low", color: "#2ed573" },
};

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), completed: false, priority, createdAt: new Date().toLocaleDateString("en-GB") }]);
    setInput("");
  };

  const toggleTask = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const saveEdit = (id) => {
    if (!editText.trim()) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editText.trim() } : t)));
    setEditId(null);
  };
  const clearCompleted = () => setTasks(tasks.filter((t) => !t.completed));
  const filtered = tasks.filter((t) => filter === "Active" ? !t.completed : filter === "Completed" ? t.completed : true);
  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <header>
        <h1><span className="title-accent">DO</span><span className="title-dot">·</span>IT</h1>
        <p className="subtitle">Stay focused. Stay done.</p>
      </header>
      <div className="input-area">
        <div className="input-row">
          <input type="text" className="task-input" placeholder="What needs to be done?" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTask()} />
          <button className="add-btn" onClick={addTask}>+</button>
        </div>
        <div className="priority-row">
          {Object.entries(PRIORITIES).map(([key, { label, color }]) => (
            <button key={key} className={"priority-chip" + (priority === key ? " active" : "")} style={{ "--chip-color": color }} onClick={() => setPriority(key)}>
              <span className="chip-dot" />{label}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-bar">
        {FILTERS.map((f) => <button key={f} className={"filter-btn" + (filter === f ? " active" : "")} onClick={() => setFilter(f)}>{f}</button>)}
        <span className="remaining">{remaining} left</span>
      </div>
      <ul className="task-list">
        {filtered.length === 0 && <li className="empty-state"><span>Nothing here yet.</span></li>}
        {filtered.map((task) => (
          <li key={task.id} className={"task-item" + (task.completed ? " done" : "")} style={{ "--p-color": PRIORITIES[task.priority]?.color }}>
            <div className="task-left">
              <button className="check-btn" onClick={() => toggleTask(task.id)}>{task.completed ? "✅" : "⭕"}</button>
              <span className="priority-bar" />
              {editId === task.id ? (
                <input autoFocus className="edit-input" value={editText} onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") saveEdit(task.id); if (e.key === "Escape") setEditId(null); }} onBlur={() => saveEdit(task.id)} />
              ) : (
                <div className="task-info">
                  <span className="task-text">{task.text}</span>
                  <span className="task-date">{task.createdAt}</span>
                </div>
              )}
            </div>
            <div className="task-actions">
              {editId !== task.id && <button className="action-btn edit" onClick={() => { setEditId(task.id); setEditText(task.text); }}>✏️</button>}
              <button className="action-btn delete" onClick={() => deleteTask(task.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
      {tasks.some((t) => t.completed) && <button className="clear-btn" onClick={clearCompleted}>Clear completed</button>}
      <footer>Built with React · Stored locally</footer>
    </div>
  );
}

export default App;
EOFcat > ~/Desktop/todo-app/src/App.jsx << 'EOF'
import { useState, useEffect } from "react";
import "./App.css";

const FILTERS = ["All", "Active", "Completed"];
const PRIORITIES = {
  high: { label: "High", color: "#ff4757" },
  medium: { label: "Medium", color: "#ffa502" },
  low: { label: "Low", color: "#2ed573" },
};

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), completed: false, priority, createdAt: new Date().toLocaleDateString("en-GB") }]);
    setInput("");
  };

  const toggleTask = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const saveEdit = (id) => {
    if (!editText.trim()) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editText.trim() } : t)));
    setEditId(null);
  };
  const clearCompleted = () => setTasks(tasks.filter((t) => !t.completed));
  const filtered = tasks.filter((t) => filter === "Active" ? !t.completed : filter === "Completed" ? t.completed : true);
  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <header>
        <h1><span className="title-accent">DO</span><span className="title-dot">·</span>IT</h1>
        <p className="subtitle">Stay focused. Stay done.</p>
      </header>
      <div className="input-area">
        <div className="input-row">
          <input type="text" className="task-input" placeholder="What needs to be done?" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTask()} />
          <button className="add-btn" onClick={addTask}>+</button>
        </div>
        <div className="priority-row">
          {Object.entries(PRIORITIES).map(([key, { label, color }]) => (
            <button key={key} className={"priority-chip" + (priority === key ? " active" : "")} style={{ "--chip-color": color }} onClick={() => setPriority(key)}>
              <span className="chip-dot" />{label}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-bar">
        {FILTERS.map((f) => <button key={f} className={"filter-btn" + (filter === f ? " active" : "")} onClick={() => setFilter(f)}>{f}</button>)}
        <span className="remaining">{remaining} left</span>
      </div>
      <ul className="task-list">
        {filtered.length === 0 && <li className="empty-state"><span>Nothing here yet.</span></li>}
        {filtered.map((task) => (
          <li key={task.id} className={"task-item" + (task.completed ? " done" : "")} style={{ "--p-color": PRIORITIES[task.priority]?.color }}>
            <div className="task-left">
              <button className="check-btn" onClick={() => toggleTask(task.id)}>{task.completed ? "✅" : "⭕"}</button>
              <span className="priority-bar" />
              {editId === task.id ? (
                <input autoFocus className="edit-input" value={editText} onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") saveEdit(task.id); if (e.key === "Escape") setEditId(null); }} onBlur={() => saveEdit(task.id)} />
              ) : (
                <div className="task-info">
                  <span className="task-text">{task.text}</span>
                  <span className="task-date">{task.createdAt}</span>
                </div>
              )}
            </div>
            <div className="task-actions">
              {editId !== task.id && <button className="action-btn edit" onClick={() => { setEditId(task.id); setEditText(task.text); }}>✏️</button>}
              <button className="action-btn delete" onClick={() => deleteTask(task.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
      {tasks.some((t) => t.completed) && <button className="clear-btn" onClick={clearCompleted}>Clear completed</button>}
      <footer>Built with React · Stored locally</footer>
    </div>
  );
}

export default App;
