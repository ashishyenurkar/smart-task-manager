import express from "express";
import {
  createTask,
  updateTask,
  deleteTask,
  completeTask,
  getUserTasks,
  getBlockedTasks,
  getAllTasks
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/create", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.post("/:id/complete", completeTask);
router.get("/user/:userId", getUserTasks);
router.get("/blocked", getBlockedTasks);
router.get("/", getAllTasks);

export default router;
