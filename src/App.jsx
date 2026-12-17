import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("semua");

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = totalCount - completedCount;
  const percent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.completed;
    if (filter === "selesai") return todo.completed;
    return true;
  });

  return (
    <div className="page-shell">
      <main className="workspace">
        <aside className="sidebar">
          <div className="brand-block">
            <h1>To-Do List</h1>
            <p className="subtitle">
              Ruang tenang untuk mencatat prioritas dan menyelesaikan tugas satu
              per satu.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">{totalCount}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{activeCount}</span>
              <span className="stat-label">Aktif</span>
            </div>
            <div className="stat-card highlight">
              <span className="stat-number">{completedCount}</span>
              <span className="stat-label">Selesai</span>
            </div>
          </div>

          <div className="progress-card">
            <div className="progress-header">
              <span>Progres Harian</span>
              <strong>{percent}%</strong>
            </div>
            <div className="progress" title={`${percent}% selesai`}>
              <div className="progress-bar" style={{ width: `${percent}%` }} />
            </div>
          </div>

          <TodoForm onAddTodo={addTodo} />

          <footer className="app-footer">
            <span className="monogram">NA</span>
            <div className="footer-text">
              <p>
                <strong>Nazkiya Arbika</strong>
              </p>
              <p className="footer-sub">Teknologi Web</p>
            </div>
          </footer>
        </aside>

        <section className="main-panel">
          <div className="panel-header">
            <div className="panel-title-group">
              <h2>Daftar Tugas</h2>
              <span className="count-pill">{filteredTodos.length}</span>
            </div>

            <div className="filters" role="tablist" aria-label="Filter tugas">
              {["semua", "aktif", "selesai"].map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  className={filter === f ? "active" : ""}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="list-container">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;