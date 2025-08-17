import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

router.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ err: "Failed to fetch the todos list" })
  }
});

router.get("/todos/filter", async (req, res) => {
  try {
    const { completed } = req.query;
    if (completed === undefined) {
      return res.status(400).json({ error: "Query parameter 'completed' is required" });
    }
    const todos = await Todo.find({ completed: completed === "true" });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: "Failed to filter todos" });
  }
});

router.post("/todos", async (req, res) => {
  try {
    const { text } = req.body;
    const todo = new Todo({ text, completed: false });
    await todo.save();
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ error: "Failed to add todo" });
  }
})

router.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      id,
      { $set: { ...(text !== undefined && { text }), ...(completed !== undefined && { completed }) } },
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    res.status(400).json({ error: "Failed to update todo" });
  }
});

router.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete todo" });
  }
});

router.delete("/todos", async (req, res) => {
  try {
    const result = await Todo.deleteMany({});
    res.json({ message: "All todos deleted", deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear all todos" });
  }
});

export default router;