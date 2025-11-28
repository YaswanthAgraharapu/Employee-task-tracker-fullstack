import express from "express";
import {
  createTask,
  listTasks,
  updateTask,
  deleteTask,
  dashboardSummary
} from "../controllers/taskController.js";
import { auth, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.use(auth);

router.get("/", listTasks);
router.get("/summary", dashboardSummary);
router.post("/", isAdmin, createTask);
router.put("/:id", updateTask);
router.delete("/:id", isAdmin, deleteTask);

export default router;
