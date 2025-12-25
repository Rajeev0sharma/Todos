import { useState } from "react";
import "./Todo.css";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { Clock } from "./Clock";
import {
  getLocalStoreageTodoDate,
  setLocalStoreageTodoDate,
} from "./TodoLocalStoreage";

export const Todo = () => {
  const [task, setTask] = useState(getLocalStoreageTodoDate());

  const handleSubmit = (inputValue) => {
    const { content, id, checked } = inputValue;
    if (!content.trim()) return;

    const exist = task.find(
      (curElem) =>
        curElem.content.toLowerCase() === content.toLocaleLowerCase()
    );
    if (exist) {
      alert(`Todo already exist`);
      return;
    }

    setTask((prevTask) => [...prevTask, { id, content, checked }]);
  };

  setLocalStoreageTodoDate(task);

  const handleDelete = (value) => {
    const filteredTask = task.filter((curTask) => curTask.content !== value);
    setTask(filteredTask);
  };

  const handleCleanAll = () => {
    setTask([]);
  };

  const handleCheckedTodo = (content) => {
    const updateTask = task.map((curTask) => {
      if (curTask.content === content) {
        return { ...curTask, checked: !curTask.checked };
      } else {
        return curTask;
      }
    });
    setTask(updateTask);
  };

  return (
    <main className="todo-page">
      <div className="todo-container">
        <h1 className="todo-title">Todo List</h1>

        <section className="todo-header">
          {/* inside Clock component use <p className="todo-time"> */}
          <Clock />
        </section>

        <section className="todo-form-section">
          <TodoForm onAddTodo={handleSubmit} />
        </section>

        <section className="todo-list-section">
          <ul className="todo-list">
            {task.map((curElem) => (
              <TodoList
                key={curElem.id}
                data={curElem.content}
                onHandleDeleteTodo={handleDelete}
                onHandleCheckedTodo={handleCheckedTodo}
                checked={curElem.checked}
              />
            ))}
          </ul>

          <button
            className="todo-clean-btn"
            onClick={handleCleanAll}
          >
            Clean All
          </button>
        </section>
      </div>
    </main>
  );
};


