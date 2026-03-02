export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li style={itemStyle}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span
        style={{
          marginLeft: "10px",
          textDecoration: todo.completed ? "line-through" : "none"
        }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        style={{ marginLeft: "auto" }}
      >
        Delete
      </button>
    </li>
  );
}

const itemStyle = {
  display: "flex",
  alignItems: "center",
  padding: "8px",
  borderBottom: "1px solid #ddd"
};