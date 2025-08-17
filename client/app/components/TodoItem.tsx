import { updateTodo, deleteTodo } from "../lib/api";
import { toast } from "react-hot-toast";

interface TodoItemProps {
  _id: string;
  text: string;
  completed: boolean;
  onUpdate: () => void;
  onDelete: () => void;
}

export default function TodoItem({ _id, text, completed, onUpdate, onDelete }: TodoItemProps) {
  const handleToggle = async () => {
    try {
      await updateTodo(_id, undefined, !completed);
      onUpdate();
      toast.success("To-do updated");
    } catch {
      toast.error("Failed to update to-do");
    }
  };

  const handleEdit = async () => {
    const newText = prompt("Edit to-do:", text);
    if (newText && newText.trim() && newText !== text) {
      try {
        await updateTodo(_id, newText.trim());
        onUpdate();
        toast.success("To-do updated");
      } catch {
        toast.error("Failed to update to-do");
      }
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(_id);
      onDelete();
      toast.success("To-do deleted");
    } catch {
      toast.error("Failed to delete to-do");
    }
  };

  return (
    <div className={`flex p-4 bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition border border-gray-700 ${completed ? 'opacity-70' : ''} gap-3 min-h-[80px]`}>
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <input type="checkbox" checked={completed} onChange={handleToggle} className="accent-blue-500 w-5 h-5 mt-1 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <span className={`${completed ? "line-through text-gray-500" : "text-gray-100 font-medium"} break-words leading-relaxed block`}>{text}</span>
        </div>
      </div>
      <div className="flex gap-2 flex-shrink-0 items-start">
        <button onClick={handleEdit} className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 transition shadow text-sm whitespace-nowrap h-[36px]">Edit</button>
        <button onClick={handleDelete} className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 transition shadow text-sm whitespace-nowrap h-[36px]">Delete</button>
      </div>
    </div>
  );
}