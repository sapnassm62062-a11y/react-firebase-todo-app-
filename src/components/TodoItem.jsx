import "../styles/TodoItem.css";

function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {
  return (
    <div className="todo-item">

      <div className="todo-content">

        <h3
          className={todo.completed ? "completed-title" : ""}
        >
          {todo.title}
        </h3>

        <p>{todo.description}</p>

      </div>

      <div className="todo-right">

        <span
          className={
            todo.completed
              ? "status completed"
              : "status pending"
          }
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>

        <div className="buttons">

          <button
            className="complete-btn"
            onClick={() => toggleComplete(todo)}
          >
            {todo.completed ? "Undo" : "Complete"}
          </button>

          <button
            className="edit-btn"
            onClick={() => editTodo(todo)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteTodo(todo.id)}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default TodoItem;