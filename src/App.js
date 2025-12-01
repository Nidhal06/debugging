import logo from "./logo.svg";
import "./App.css";
import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Install React DevTools", completed: true },
    { id: 2, text: "Inspect component tree", completed: false },
    { id: 3, text: "Fix props/state issues", completed: false },
  ]);

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="App">
      <main style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "1rem" }}>Counter</h2>
        <Counter initial={0} step={1} />

        <h2 style={{ marginTop: "2rem", marginBottom: "1rem" }}>Todo List</h2>
        <TodoList todos={todos} onToggle={handleToggle} />
      </main>
    </div>
  );
}

export default App;
