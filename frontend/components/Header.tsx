"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { User } from "../types/user";

export default function Header() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user") || "null");
    if (loggedUser) setUser(loggedUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <header className="flex justify-between items-center bg-gray-900 text-white px-6 py-3 shadow">
      <nav className="space-x-4">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/tasks" className="hover:underline">Tasks</Link>
        <Link href="/users" className="hover:underline">Users</Link>
      </nav>
      <div>
        {user ? (
          <div className="flex items-center space-x-4">
            <span>👋 {user.username}</span>
            <button
              onClick={logout}
              className="bg-red-600 px-3 py-1 rounded text-sm"
            >
              Logout
            </button>
          </div>
        ) : (
          <span className="italic text-sm">Not logged in</span>
        )}
      </div>
    </header>
  );
}
