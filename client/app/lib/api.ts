import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

export interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  createdDate: string;
}

export async function getTodos(): Promise<Todo[]> {
  try {
    const res = await axios.get(`${baseURL}/todos`);
    return res.data;
  } catch (err) {
    throw new Error('Failed to fetch to-dos');
  }
}

export async function addTodo(text: string): Promise<Todo> {
  try {
    const res = await axios.post(`${baseURL}/todos`, { text });
    return res.data;
  } catch (err) {
    throw new Error('Failed to add to-do');
  }
}

export async function updateTodo(id: string, text?: string, completed?: boolean) {
  try {
    const res = await axios.put(`${baseURL}/todos/${id}`, {text, completed});
    return res.data;
  } catch (err) {
    throw new Error('Failed to update to-do');
  }
}

export async function deleteTodo(id: string) : Promise<void> {
  try {
    await axios.delete(`${baseURL}/todos/${id}`);
  } catch (err) {
    throw new Error('Failed to delete to-do');
  }
}

export async function clearTodos(): Promise<void> {
  try {
    await axios.delete(`${baseURL}/todos`);
  } catch (err) {
    throw new Error('Failed to clear to-dos');
  }
}

export async function filterTodos(completed: boolean): Promise<Todo[]> {
  try {
    const res = await axios.get(`${baseURL}/todos/filter?completed=${completed}`);
    return res.data;
  } catch (err) {
    throw new Error('Failed to filter to-dos');
  }
}