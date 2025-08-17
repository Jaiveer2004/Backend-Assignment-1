"use client";

import { useState, useEffect } from "react";
import { getTodos, Todo } from "./lib/api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { Toaster, toast } from "react-hot-toast";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshTodos = async () => {
    setLoading(true);
    try {
      const data = await getTodos();
      setTodos(data);
    } catch {
      toast.error("Failed to fetch to-dos");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (filteredTodos: Todo[]) => {
    setTodos(filteredTodos);
  };

  useEffect(() => {
    refreshTodos();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-8 bg-gray-900 rounded-xl shadow-lg border border-gray-800 mt-12 mb-12">
      <Toaster />
      <h1 className="text-3xl font-bold mb-6 text-center">To-Do App</h1>
      <TodoForm onAdd={refreshTodos} />
      {loading ? (
        <div className="text-center py-4">Loading...</div>
      ) : (
        <TodoList
          todos={todos}
          onUpdate={refreshTodos}
          onDelete={refreshTodos}
          onClear={refreshTodos}
          onFilter={handleFilter}
        />
      )}
    </div>
  );
}