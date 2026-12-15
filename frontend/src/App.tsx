import { useEffect, useState, type FormEvent } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  type Task,
} from "./api/tasks";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Không thể tải danh sách");
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      const newTask = await createTask({ title, completed: false });
      setTasks((prev) => [...prev, newTask]);
      setTitle("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Không thể thêm công việc");
    }
  }

  async function handleToggle(task: Task) {
    setError("");
    try {
      const updated = await updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Không thể cập nhật");
    }
  }

  async function handleDelete(id: number) {
    setError("");
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Không thể xóa");
    }
  }

  if (loading) return <p>Đang tải danh sách...</p>;

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Todo List (Rails + React TS)</h1>

      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập công việc mới..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Thêm</button>
      </form>

      {error && <p style={{ color: "crimson" }}>Lỗi: {error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}
          >
            <input
              type="checkbox"
              checked={Boolean(task.completed)}
              onChange={() => handleToggle(task)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>
            <button onClick={() => handleDelete(task.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}