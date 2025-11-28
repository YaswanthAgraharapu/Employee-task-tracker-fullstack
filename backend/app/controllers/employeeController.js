import bcrypt from "bcryptjs";
import Employee from "../models/Employee.js";
import Task from "../models/Task.js";

export const createEmployee = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const existing = await Employee.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already in use" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const employee = await Employee.create({
      name,
      email,
      password: hashed,
      role: role || "Employee"
    });
    const safe = {
      id: employee._id,
      name: employee.name,
      email: employee.email,
      role: employee.role
    };
    res.status(201).json(safe);
  } catch (err) {
    console.error("Create employee error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().select("-password");
    res.json(employees);
  } catch (err) {
    console.error("Get employees error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getEmployeesWithTasks = async (req, res) => {
  try {
    const employeesWithTasks = await Employee.aggregate([
      {
        $lookup: {
          from: "tasks",
          localField: "_id",
          foreignField: "employee",
          as: "tasks"
        }
      },
      {
        $project: {
          password: 0
        }
      }
    ]);
    res.json(employeesWithTasks);
  } catch (err) {
    console.error("Get employees with tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMeWithTasks = async (req, res) => {
  try {
    const emp = await Employee.findById(req.user.id).select("-password").lean();
    if (!emp) return res.status(404).json({ message: "User not found" });
    const tasks = await Task.find({ employee: req.user.id }).lean();
    res.json({ ...emp, tasks });
  } catch (err) {
    console.error("Get me with tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
