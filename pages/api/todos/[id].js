import { todos } from "./data";

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === "DELETE") {
    const index = todos.findIndex((t) => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Todo not found" });
    }

    todos.splice(index, 1);
    return res.status(200).json({ message: "Deleted" });
  }

  res.status(405).json({ error: "Method not allowed" });
}
