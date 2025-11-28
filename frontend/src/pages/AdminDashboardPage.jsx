import React, { useEffect, useState } from "react";
import { getDashboardSummary, getEmployeesWithTasks } from "../services/api";
import DashboardCards from "../components/DashboardCards";
import { getCurrentUser } from "../services/auth";
import StatusFilterBar from "../components/StatusFilterBar";
import EmployeeCard from "../components/EmployeeCard";
import AddTaskForm from "../components/AddTaskForm";

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [status, setStatus] = useState("All");
  const user = getCurrentUser();

  const load = async () => {
    try {
      const [s, emps] = await Promise.all([
        getDashboardSummary(),
        getEmployeesWithTasks()
      ]);
      setSummary(s);
      setEmployees(emps);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredEmployees =
    status === "All"
      ? employees
      : employees.map(emp => ({
          ...emp,
          tasks: emp.tasks.filter(t => t.status === status)
        }));

  return (
    <main className="main-container">
      <div className="heading-row">
        <p className="greeting">
          Hi, <span className="greeting-name">{user.name}</span>!
        </p>
        <h1 className="page-title">Admin Dashboard</h1>
      </div>

      <DashboardCards
        summary={summary || {}}
        employeeCount={employees.length}
      />

      <AddTaskForm employees={employees} onCreated={load} />

      <StatusFilterBar selected={status} onChange={setStatus} />

      <div className="employee-grid">
        {filteredEmployees.map(emp => (
          <EmployeeCard key={emp._id} employee={emp} />
        ))}
      </div>
    </main>
  );
}
