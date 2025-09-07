import React, { useState } from "react";
import "./practice.scss"

type Todo = {
  id: number;
  text: string;
};

export default function Practice() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Code a todo list" },
    { id: 2, text: "Learn React Typescript" },
  ]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput("");
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Todo List</h2>
        <p className="subtitle">Get things done, one item at a time</p>

        <div className="todo-list">
          {todos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <span>{todo.text}</span>
              <div className="actions">
                <input type="checkbox" readOnly />
              </div>
            </div>
          ))}
        </div>

        <div className="toggle">
          <label>Move done items at the end?</label>
          <input type="checkbox" readOnly />
        </div>

        <div className="add">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hackathon React Typescript"
          />
          <button className="add-btn" onClick={addTodo}>
            ADD ITEM
          </button>
        </div>
      </div>
    </div>
  );
}
