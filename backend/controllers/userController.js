import { db } from "../config/store.js";
import { User } from "../models/userModel.js";
import { generateUserId } from "../utils/idGenerator.js";

// Create new user
export const createUser = (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ msg: "Username required" });

  const newUser = new User(generateUserId(), username);
  db.users.push(newUser);
  res.json(newUser);
};

// Login (mock auth)
export const loginUser = (req, res) => {
  const { username } = req.body;
  const user = db.users.find(u => u.username === username);
  if (!user) return res.status(404).json({ msg: "User not found" });
  res.json(user);
};

// View all users
export const getAllUsers = (req, res) => {
  res.json(db.users);
};
