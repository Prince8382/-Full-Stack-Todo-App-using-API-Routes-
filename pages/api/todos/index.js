import { todos } from "./data";
import { v4 as uuidv4 } from "uuid";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(todos);
  }

  if (req.method === "POST") {
    const { task } = req.body;
    if (!task?.trim()) {
      return res.status(400).json({ error: "Task is required" });
    }

    const newTodo = {
      id: uuidv4(),
      task,
    };

    todos.push(newTodo);

    return res.status(201).json(newTodo);
  }

  res.status(405).json({ error: "Method not allowed" });
}
