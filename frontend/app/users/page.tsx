"use client";
import { useEffect, useState } from "react";
import { User } from "../../types/user";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">All Users</h1>
      <ul className="space-y-2">
        {users.map(u => (
          <li key={u.id} className="border p-2 rounded">
            {u.id}. {u.username}
          </li>
        ))}
      </ul>
    </main>
  );
}
