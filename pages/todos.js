"use client";

import { useState, useEffect } from "react";

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // GET todos from API
  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  // ADD todo
 const addTodo = async () => {
  if (!task.trim()) return;

  const res = await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task }),
  });

  const newTodo = await res.json();

  setTodos([...todos, newTodo]);   // IMPORTANT LINE
  setTask("");
};


  // DELETE todo
  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Todo App</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ flex: 1, padding: "10px", fontSize: "16px" }}
        />

        <button
          onClick={addTodo}
          style={{
            padding: "10px 15px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              padding: "10px",
              marginBottom: "10px",
              backgroundColor: "#f4f4f4",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {todo.task}
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


// Simple inline styling
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  heading: { fontSize: "2rem", marginBottom: "20px" },
  inputContainer: { display: "flex", justifyContent: "center", marginBottom: "20px" },
  input: { padding: "10px", fontSize: "1rem", flex: 1 },
  addButton: {
    padding: "10px 20px",
    marginLeft: "10px",
    cursor: "pointer",
    background: "#4CAF50",
    color: "white",
    border: "none",
  },
  list: { listStyle: "none", padding: 0 },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  deleteButton: {
    cursor: "pointer",
    background: "#f44336",
    color: "white",
    border: "none",
    padding: "5px 10px",
  },
};
