import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle }) {
  if (!Array.isArray(todos)) return null;
  return (
    <ul style={{ listStyle: "none", paddingLeft: 0 }}>
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          id={t.id}
          text={t.text}
          completed={t.completed}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
