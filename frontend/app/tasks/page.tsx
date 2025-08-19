"use client";
import { useState, useEffect } from "react";
import { Task } from "../../types/task";
import { User } from "../../types/user";
import TaskForm from "../../components/TaskForm";
import TaskList from "../../components/TaskList";
import FilterBar from "../../components/FilterBar";
import BlockedTasks from "../../components/BlockedTasks";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user") || "null");
    if (loggedUser) {
      setUser(loggedUser);
      fetchTasks();
    }
  }, []);

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/tasks");
    const data: Task[] = await res.json();
    setTasks(data);
    setFilteredTasks(data);
  };

  const handleFilter = (priority: string) => {
    if (priority === "All") {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter(t => t.priority === priority));
    }
  };

  const handleMyTasks = () => {
    if (!user) return;
    setFilteredTasks(tasks.filter(t => t.assignedTo === user.id));
  };

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Welcome, {user?.username}</h1>
      <TaskForm onTaskCreated={fetchTasks} userId={user?.id ?? null} tasks={tasks} />
      <FilterBar onFilter={handleFilter} />
      <button onClick={handleMyTasks} className="bg-purple-600 text-white px-3 py-1 rounded">My Tasks</button>
      <BlockedTasks />
      <TaskList tasks={filteredTasks} onTaskUpdated={fetchTasks} />
    </main>
  );
}
