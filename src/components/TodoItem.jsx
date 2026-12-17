function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span
          className="todo-text"
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        >
          {todo.text}
        </span>
      </label>
      <div className="todo-actions">
        <span className={`status-badge ${todo.completed ? "done" : "active"}`}>
          {todo.completed ? "Selesai" : "Aktif"}
        </span>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
          aria-label={`Hapus ${todo.text}`}
        >
          Hapus
        </button>
      </div>
    </li>
  );
}

export default TodoItem;