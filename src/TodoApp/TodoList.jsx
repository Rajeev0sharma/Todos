import { FaCheck } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

export const TodoList = ({
  data,
  onHandleDeleteTodo,
  onHandleCheckedTodo,
  checked,
}) => {
  return (
    <li className="todo-item">
      <span className={checked ? "checkList" : "notCheckList"}>{data}</span>

      <div className="todo-actions">
        <button
          className="todo-icon-btn todo-check-btn"
          onClick={() => onHandleCheckedTodo(data)}
        >
          <FaCheck />
        </button>

        <button
          className="todo-icon-btn todo-delete-btn"
          onClick={() => onHandleDeleteTodo(data)}
        >
          <MdDelete />
        </button>
      </div>
    </li>
  );
};


