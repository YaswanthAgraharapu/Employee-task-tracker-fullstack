import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const { title, description, employeeId, dueDate } = req.body;
  try {
    const task = await Task.create({
      title,
      description,
      employee: employeeId, // The employee to whom the task is assigned
      createdBy: req.user.id, // The admin who created the task
      dueDate
    });
    res.status(201).json(task);
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const listTasks = async (req, res) => {
  try {
    const filter = req.user.role === "Admin" ? {} : { employee: req.user.id };
    const tasks = await Task.find(filter)
      .populate("employee", "name role")
      .populate("createdBy", "name role");
    res.json(tasks);
  } catch (err) {
    console.error("List tasks error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  try {
    const task = await Task.findByIdAndUpdate(id, req.body, { new: true });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const dashboardSummary = async (req, res) => {
  try {
    const filter = req.user.role === "Admin" ? {} : { employee: req.user.id };
    const tasks = await Task.find(filter).lean();
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "Completed").length;
    const pending = tasks.filter(t => t.status === "Pending").length;
    const inProgress = tasks.filter(t => t.status === "In Progress").length;
    const pendingApproval = tasks.filter(t => t.status === "Pending Approval").length;
    const completionRate = total ? Number(((completed / total) * 100).toFixed(2)) : 0;
    res.json({ total, completed, pending, inProgress, pendingApproval, completionRate });
  } catch (err) {
    console.error("Dashboard summary error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
