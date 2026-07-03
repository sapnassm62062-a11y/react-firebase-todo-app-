import { useState } from "react";
import "../styles/TodoForm.css";

function TodoForm({ addTodo }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter task title");
      return;
    }

    addTodo(title, description);

    setTitle("");
    setDescription("");
  };

  return (
    <div className="todo-form-card">

      <h2>Add New Task</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button type="submit">
          + Add Task
        </button>

      </form>

    </div>
  );
}

export default TodoForm;