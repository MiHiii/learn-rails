export interface Task {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TaskPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}

interface ApiErrorResponse {
  errors?: string[];
  message?: string;
}

const API_BASE: string = import.meta.env.VITE_API_URL;

async function handleResponse<T>(res: Response): Promise<T> {
  if (res.status === 204) {
    return undefined as T;
  }

  const data = await res.json();

  if (!res.ok) {
    const errData = data as ApiErrorResponse;
    const errorMessage = errData.errors
      ? errData.errors.join(", ")
      : errData.message || "Request failed";
    throw new Error(errorMessage);
  }

  return data as T;
}

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${API_BASE}/tasks`);
  return handleResponse<Task[]>(res);
}

export async function createTask(payload: TaskPayload): Promise<Task> {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: payload }),
  });
  return handleResponse<Task>(res);
}

export async function updateTask(id: number, payload: TaskPayload): Promise<Task> {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: payload }),
  });
  return handleResponse<Task>(res);
}

export async function deleteTask(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "DELETE",
  });
  return handleResponse<void>(res);
}