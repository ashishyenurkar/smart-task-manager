"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "../types/user";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const createUser = async () => {
    const res = await fetch("http://localhost:5000/users/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username }),
    });
    const data: User = await res.json();
    alert("User created: " + data.username);
  };

  const login = async () => {
    const res = await fetch("http://localhost:5000/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username }),
    });
    const data: User = await res.json();
    if (data.username) {
      localStorage.setItem("user", JSON.stringify(data));
      router.push("/tasks");
    } else {
      alert("User not found!");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 space-y-4">
      <h1 className="text-2xl font-bold">Smart Task Manager</h1>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter username"
        className="border p-2 rounded"
      />
      <div className="space-x-2">
        <button onClick={createUser} className="bg-blue-500 text-white px-3 py-1 rounded">Create User</button>
        <button onClick={login} className="bg-green-500 text-white px-3 py-1 rounded">Login</button>
      </div>
      <button
        onClick={() => router.push("/users")}
        className="underline text-blue-400"
      >
        View All Users
      </button>
    </main>
  );
}
