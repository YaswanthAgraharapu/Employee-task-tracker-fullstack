import React from "react";

const statusToClass = status => {
  const s = status.toLowerCase();
  if (s === "pending") return "task-badge--pending";
  if (s === "in progress") return "task-badge--in-progress";
  if (s === "pending approval") return "task-badge--pending-approval";
  if (s === "completed") return "task-badge--completed";
  return "";
};

export default function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <h3 className="employee-name">{employee.name}</h3>
      <p className="employee-role">{employee.role}</p>
      {employee.tasks && employee.tasks.length ? (
        employee.tasks.map(task => (
          <div key={task._id} className="task-row">
            <span>{task.title}</span>
            <span className={`task-badge ${statusToClass(task.status)}`}>
              {task.status}
            </span>
          </div>
        ))
      ) : (
        <p style={{ fontSize: "0.8rem", color: "#9ca3af" }}>No tasks</p>
      )}
    </div>
  );
}
