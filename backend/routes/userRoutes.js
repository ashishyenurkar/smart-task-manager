import express from "express";
import { createUser, loginUser, getAllUsers } from "../controllers/userController.js";

const router = express.Router();

router.post("/create", createUser);
router.post("/login", loginUser);
router.get("/", getAllUsers);

export default router;
