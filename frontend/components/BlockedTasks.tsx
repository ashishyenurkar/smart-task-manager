"use client";
import { useState } from "react";
import { Task } from "../types/task";

export default function BlockedTasks() {
  const [blocked, setBlocked] = useState<Task[]>([]);
  const [show, setShow] = useState(false);

  const fetchBlocked = async () => {
    const res = await fetch("http://localhost:5000/tasks/blocked");
    const data: Task[] = await res.json();
    setBlocked(data);
    setShow(true);
  };

  return (
    <div className="mb-4">
      <button
        onClick={fetchBlocked}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Show Blocked Tasks
      </button>

      {show && (
        <div className="mt-3 border p-3 rounded">
          <h2 className="font-bold mb-2">⛔ Blocked Tasks</h2>
          {blocked.length > 0 ? (
            <ul className="space-y-2">
              {blocked.map((t) => (
                <li key={t.id} className="border p-2 rounded">
                  {t.title} (Depends on {t.dependencies.join(", ")})
                </li>
              ))}
            </ul>
          ) : (
            <p>No blocked tasks ✅</p>
          )}
        </div>
      )}
    </div>
  );
}
