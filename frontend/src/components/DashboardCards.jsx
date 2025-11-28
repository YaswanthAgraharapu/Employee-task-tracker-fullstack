import React from "react";

export default function DashboardCards({ summary, employeeCount }) {
  const total = summary?.total ?? 0;
  const completion = summary?.completionRate ?? 0;

  return (
    <div className="dashboard-cards">
      <div className="dashboard-card">
        <div className="dashboard-card-label">Employees</div>
        <div className="dashboard-card-value">
          {employeeCount ?? 0}
        </div>
      </div>
      <div className="dashboard-card">
        <div className="dashboard-card-label">Total Tasks</div>
        <div className="dashboard-card-value">{total}</div>
      </div>
      <div className="dashboard-card">
        <div className="dashboard-card-label">Completion Rate</div>
        <div className="dashboard-card-value">{completion.toFixed(2)}%</div>
      </div>
    </div>
  );
}
