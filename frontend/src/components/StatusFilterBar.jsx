import React from "react";

const OPTIONS = [
  { label: "All", value: "All", className: "status-pill--all" },
  { label: "Pending", value: "Pending", className: "status-pill--pending" },
  { label: "In Progress", value: "In Progress", className: "status-pill--in-progress" },
  {
    label: "Pending Approval",
    value: "Pending Approval",
    className: "status-pill--pending-approval"
  },
  { label: "Completed", value: "Completed", className: "status-pill--completed" }
];

export default function StatusFilterBar({ selected, onChange }) {
  return (
    <div className="status-filter-bar">
      {OPTIONS.map(opt => (
        <button
          key={opt.value}
          type="button"
          className={`status-pill ${opt.className} ${
            selected === opt.value ? "status-pill--active" : ""
          }`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
