import TodoItem from "./TodoItem";
import { Todo, filterTodos, clearTodos } from "../lib/api";
import { toast } from "react-hot-toast";

interface TodoListProps {
  todos: Todo[];
  onUpdate: () => void | Promise<void>;
  onDelete: () => void | Promise<void>;
  onClear: () => void | Promise<void>;
  onFilter: (todos: Todo[]) => void;
}

export default function TodoList({ todos, onUpdate, onDelete, onClear, onFilter }: TodoListProps) {
  const handleFilterAll = () => {
    onUpdate();
  };

  const handleFilterCompleted = async () => {
    try {
      const completedTodos = await filterTodos(true);
      onFilter(completedTodos);
    } catch (error) {
      toast.error("Failed to filter completed todos");
    }
  };

  const handleFilterIncomplete = async () => {
    try {
      const incompleteTodos = await filterTodos(false);
      onFilter(incompleteTodos);
    } catch (error) {
      toast.error("Failed to filter incomplete todos");
    }
  };

  const handleClearAll = async () => {
    try {
      await clearTodos();
      toast.success("All todos cleared!");
      onClear();
    } catch (error) {
      toast.error("Failed to clear all todos");
    }
  };

  return (
    <div className="space-y-4 mt-6 bg-gray-800 rounded-xl shadow p-6 border border-gray-700">
      {todos.length === 0 ? (
        <div className="text-center text-gray-400 py-8">No to-dos found.</div>
      ) : (
        todos.map(todo => (
          <TodoItem
            key={todo._id}
            {...todo}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))
      )}
      <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-700">
        <div className="flex gap-2">
          <button
            className="bg-gray-700 text-gray-100 px-4 py-2 rounded hover:bg-gray-600 border border-gray-600 transition text-sm"
            onClick={handleFilterAll}
          >
            All
          </button>
          <button
            className="bg-gray-700 text-gray-100 px-4 py-2 rounded hover:bg-gray-600 border border-gray-600 transition text-sm"
            onClick={handleFilterCompleted}
          >
            Completed
          </button>
          <button
            className="bg-gray-700 text-gray-100 px-4 py-2 rounded hover:bg-gray-600 border border-gray-600 transition text-sm"
            onClick={handleFilterIncomplete}
          >
            Incomplete
          </button>
        </div>
        <button
          className="ml-auto bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition shadow border border-red-700 text-sm"
          onClick={handleClearAll}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
