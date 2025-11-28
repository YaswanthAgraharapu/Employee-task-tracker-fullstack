import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Employee from "../../app/models/Employee.js";
import Task from "../../app/models/Task.js";

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'employee_task_tracker' });
    console.log("Connected to MongoDB for seeding");

    await Task.deleteMany({});
    await Employee.deleteMany({});

    const adminPass = await bcrypt.hash("Admin@123", 10);
    const userPass = await bcrypt.hash("User@123", 10);

    const admin = await Employee.create({
      name: "Admin User",
      email: "admin@prou.com",
      password: adminPass,
      role: "Admin"
    });

    const alice = await Employee.create({
      name: "Alice Johnson",
      email: "alice@prou.com",
      password: userPass,
      role: "Employee"
    });

    const bob = await Employee.create({
      name: "Bob Smith",
      email: "bob@prou.com",
      password: userPass,
      role: "Employee"
    });

    const charlie = await Employee.create({
      name: "Charlie Brown",
      email: "charlie@prou.com",
      password: userPass,
      role: "Employee"
    });

    const tasks = [
      {
        title: "Build login page",
        description: "Create responsive login UI for internal portal",
        status: "Completed",
        dueDate: new Date("2024-05-10"),
        employee: alice._id,
        createdBy: admin._id
      },
      {
        title: "Implement dashboard",
        description: "Main overview cards and charts",
        status: "In Progress",
        dueDate: new Date("2024-06-15"),
        employee: alice._id,
        createdBy: admin._id
      },
      {
        title: "Fix API integration",
        description: "Resolve 500 errors on task creation",
        status: "Pending",
        dueDate: new Date("2024-06-20"),
        employee: bob._id,
        createdBy: admin._id
      },
      {
        title: "Prepare sprint report",
        description: "Summarize completed tasks for management",
        status: "Pending Approval",
        dueDate: new Date("2024-06-25"),
        employee: charlie._id,
        createdBy: admin._id
      }
    ];

    await Task.insertMany(tasks);
    console.log("Seed complete");
  } catch (err) {
    console.error("Seed error:", err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();
