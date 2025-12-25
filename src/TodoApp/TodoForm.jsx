import { useState } from "react";

export const TodoForm = ({ onAddTodo }) => {
  const [inputValue, setInput] = useState({
    id: "",
    content: "",
    checked: false,
  });

  const handleInputChange = (value) => {
    setInput({
      id: value,
      content: value,
      checked: false,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (inputValue.content.trim() === "") return;

    onAddTodo(inputValue);

    setInput({
      id: "",
      content: "",
      checked: false,
    });
  };

  return (
    <form className="todo-input-row" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        placeholder="Enter task..."
        value={inputValue.content}
        onChange={(e) => handleInputChange(e.target.value)}
      />
      <button className="todo-add-btn" type="submit">
        Add Task
      </button>
    </form>
  );
};
