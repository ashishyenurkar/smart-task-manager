"use client";
import { useState } from "react";
import { Task } from "../types/task";

interface TaskFormProps {
  onTaskCreated: () => void;
  userId: number | null;
  tasks: Task[];
}

export default function TaskForm({ onTaskCreated, userId, tasks }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("To Do");
  const [dependencies, setDependencies] = useState<number[]>([]);

  const toggleDependency = (id: number) => {
    setDependencies(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const createTask = async () => {
    if (!userId) return alert("Please login first!");
    await fetch("http://localhost:5000/tasks/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description: desc,
        priority,
        status,
        assignedTo: userId,
        dependencies,
      }),
    });
    setTitle("");
    setDesc("");
    setDependencies([]);
    onTaskCreated();
  };

  return (
    <div className="mb-4 border p-4 rounded">
      <h2 className="font-bold mb-2">Create Task</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" className="border p-2 mr-2 rounded" />
      <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" className="border p-2 mr-2 rounded" />
      <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border p-2 mr-2 rounded">
        <option>Low</option><option>Medium</option><option>High</option>
      </select>
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="border p-2 mr-2 rounded">
        <option>To Do</option><option>In Progress</option><option>Done</option>
      </select>
      <div className="mt-2">
        <p className="font-semibold">Dependencies:</p>
        {tasks.map(t => (
          <label key={t.id} className="mr-2">
            <input
              type="checkbox"
              checked={dependencies.includes(t.id)}
              onChange={() => toggleDependency(t.id)}
            />
            {t.title}
          </label>
        ))}
      </div>
      <button onClick={createTask} className="bg-blue-600 text-white px-3 py-1 rounded mt-2">Add Task</button>
    </div>
  );
}
