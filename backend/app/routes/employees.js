import express from "express";
import {
  createEmployee,
  getEmployees,
  getEmployeesWithTasks,
  getMeWithTasks
} from "../controllers/employeeController.js";
import { auth, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.use(auth);

router.get("/", getEmployees);
router.get("/with-tasks", isAdmin, getEmployeesWithTasks);
router.get("/me-with-tasks", getMeWithTasks);
router.post("/", isAdmin, createEmployee);

export default router;
