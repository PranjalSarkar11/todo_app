import { useState } from "react";

function App() {
  const [taskText, setTaskText] = useState("");

  const [todos, setTodos] = useState([]);

  function handleAddTodo(event) {
    event.preventDefault();

    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTodo = {
      id: crypto.randomUUID(), // Unique ID for React's `key` prop
      text: trimmed,
      done: false,
    };

    setTodos((previousTodos) => [...previousTodos, newTodo]);

    setTaskText("");
  }

  function handleToggleTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  function handleDeleteTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  }

  return (
    <main>
      <h1>To-Do List</h1>

     
      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Add a task..."
        />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 ? (
        <p>No tasks yet. Add one above.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => handleToggleTodo(todo.id)}
                />
                <span
                  style={{
                    textDecoration: todo.done ? "line-through" : "none",
                  }}
                >
                  {todo.text}
                </span>
              </label>

              <button type="button" onClick={() => handleDeleteTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;