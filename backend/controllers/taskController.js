import { db } from "../config/store.js";
import { Task } from "../models/taskModel.js";
import { generateTaskId } from "../utils/idGenerator.js";

// Create task
export const createTask = (req, res) => {
  const { title, description, priority, status, assignedTo, dependencies } = req.body;

  if (!title) return res.status(400).json({ msg: "Title is required" });

  const newTask = new Task(generateTaskId(), title, description, priority, status, assignedTo, dependencies);
  db.tasks.push(newTask);
  res.json(newTask);
};

// Update task
export const updateTask = (req, res) => {
  const task = db.tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).json({ msg: "Task not found" });

  Object.assign(task, req.body);
  res.json(task);
};

// Delete task
export const deleteTask = (req, res) => {
  db.tasks = db.tasks.filter(t => t.id != req.params.id);
  res.json({ msg: "Task deleted" });
};

// Mark complete
export const completeTask = (req, res) => {
  const task = db.tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).json({ msg: "Task not found" });

  const deps = db.tasks.filter(t => task.dependencies.includes(t.id));
  const pendingDeps = deps.filter(d => !d.completed);

  if (pendingDeps.length > 0) {
    return res.status(400).json({ msg: "Dependencies not completed yet" });
  }

  task.completed = true;
  task.status = "Done";
  res.json(task);
};

// Tasks by user
export const getUserTasks = (req, res) => {
  const tasks = db.tasks.filter(t => t.assignedTo == req.params.userId);
  res.json(tasks);
};

// Blocked tasks
export const getBlockedTasks = (req, res) => {
  const blocked = db.tasks.filter(t =>
    t.dependencies.some(depId => {
      const depTask = db.tasks.find(d => d.id === depId);
      return depTask && !depTask.completed;
    })
  );
  res.json(blocked);
};

// All tasks
export const getAllTasks = (req, res) => {
  res.json(db.tasks);
};
