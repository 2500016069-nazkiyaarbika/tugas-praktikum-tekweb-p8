import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") {
      setError("Tuliskan nama tugas terlebih dahulu.");
      return;
    }

    onAddTodo(text.trim());
    setText("");
    setError("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="todo-input">
        Tambah Tugas Baru
      </label>
      <div className="form-row">
        <input
          id="todo-input"
          type="text"
          placeholder="Contoh: Selesaikan laporan praktikum..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
        />
        <button type="submit">
          <span>Tambah</span>
        </button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default TodoForm;