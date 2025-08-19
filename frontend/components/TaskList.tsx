"use client";
import { Task } from "../types/task";

interface TaskListProps {
  tasks: Task[];
  onTaskUpdated: () => void;
}

export default function TaskList({ tasks, onTaskUpdated }: TaskListProps) {
  if (tasks.length === 0) return <p>No tasks yet.</p>;

  const markComplete = async (id: number) => {
    const res = await fetch(`http://localhost:5000/tasks/${id}/complete`, { method: "POST" });
    const data = await res.json();
    if (data.msg) alert(data.msg);
    onTaskUpdated();
  };

  const deleteTask = async (id: number) => {
    await fetch(`http://localhost:5000/tasks/${id}`, { method: "DELETE" });
    onTaskUpdated();
  };

  return (
    <div className="space-y-2">
      {tasks.map(task => (
        <div key={task.id} className="border p-3 rounded shadow">
          <h3 className="font-bold">{task.title}</h3>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>
          <p>Priority: {task.priority}</p>
          <p>Assigned To: {task.assignedTo}</p>
          {task.dependencies.length > 0 && (
            <p>Depends on: {task.dependencies.join(", ")}</p>
          )}
          {!task.completed && (
            <button onClick={() => markComplete(task.id)} className="bg-green-600 text-white px-3 py-1 mt-2 rounded">
              Mark Complete
            </button>
          )}
          <button onClick={() => deleteTask(task.id)} className="bg-red-600 text-white px-3 py-1 mt-2 rounded ml-2">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
