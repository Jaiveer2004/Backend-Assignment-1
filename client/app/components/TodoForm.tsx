import { useState } from "react";
import { addTodo } from "@/app/lib/api";
import { toast } from "react-hot-toast";

interface TodoFormProps {
  onAdd: () => void;
}

export default function TodoForm({onAdd} : TodoFormProps) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      toast.error("Please enter a to-do!");
      return;
    }
    setLoading(true);
    try {
      await addTodo(text.trim());
      setText("");
      onAdd();
      toast.success("To-do added!");
    } catch(error) {
      toast.error("Failed to add to-do!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4 bg-gray-800 shadow rounded-xl mb-4 border border-gray-700">
      <input
        className="flex-1 bg-gray-700 text-gray-100 border border-gray-600 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new to-do"
        disabled={loading}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}