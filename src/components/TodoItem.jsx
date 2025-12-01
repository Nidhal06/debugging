export default function TodoItem({ id, text, completed, onToggle }) {
  return (
    <li style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <input
        id={`todo-${id}`}
        type="checkbox"
        checked={completed}
        onChange={() => onToggle(id)}
      />
      <label
        htmlFor={`todo-${id}`}
        style={{ textDecoration: completed ? "line-through" : "none" }}
      >
        {text}
      </label>
    </li>
  );
}
