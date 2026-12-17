import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="empty">
        <div className="empty-icon">✦</div>
        <p className="empty-title">Belum ada tugas</p>
        <p className="empty-sub">
          Tambahkan tugas baru di panel kiri untuk mulai merapikan harimu.
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;