import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        style={inputStyle}
      />
      <button type="submit">Add</button>
    </form>
  );
}

const inputStyle = {
  padding: "8px",
  width: "70%",
  marginRight: "10px"
};