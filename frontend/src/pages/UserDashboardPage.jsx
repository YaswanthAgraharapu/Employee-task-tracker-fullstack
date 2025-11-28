import React, { useEffect, useState } from "react";
import { getMeWithTasks } from "../services/api";
import { getCurrentUser } from "../services/auth";
import DashboardCards from "../components/DashboardCards";
import StatusFilterBar from "../components/StatusFilterBar";
import EmployeeCard from "../components/EmployeeCard";

export default function UserDashboardPage() {
  const [employeeData, setEmployeeData] = useState(null);
  const [status, setStatus] = useState("All");
  const user = getCurrentUser();

  useEffect(() => {
    getMeWithTasks().then(setEmployeeData).catch(console.error);
  }, []);

  const tasks = employeeData?.tasks || [];
  const filteredTasks =
    status === "All" ? tasks : tasks.filter(t => t.status === status);

  const employeeWithTasks = {
    ...employeeData,
    tasks: filteredTasks
  };

  const summary = {
    total: tasks.length,
    completionRate: tasks.length > 0 ? (tasks.filter(t => t.status === "Completed").length / tasks.length) * 100 : 0
  };

  return (
    <main className="main-container">
      <div className="heading-row">
        <p className="greeting">
          Hi, <span className="greeting-name">{user.name}</span>!
        </p>
        <h1 className="page-title">My Dashboard</h1>
      </div>

      <DashboardCards summary={summary} employeeCount={1} />

      <StatusFilterBar selected={status} onChange={setStatus} />

      <EmployeeCard employee={employeeWithTasks} />
    </main>
  );
}
