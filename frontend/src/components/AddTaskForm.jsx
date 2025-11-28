import React, { useState } from "react";
import { createTask } from "../services/api";

export default function AddTaskForm({ employees, onCreated }) {
  const [employeeId, setEmployeeId] = useState(employees[0]?._id || "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (employees.length > 0 && !employeeId) {
      setEmployeeId(employees[0]._id);
    }
  }, [employees, employeeId]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!employeeId || !title.trim() || !dueDate) return;
    setLoading(true);
    try {
      await createTask({ employeeId, title, description, dueDate });
      setTitle("");
      setDescription("");
      setDueDate("");
      if (onCreated) onCreated();
    } catch (err) {
      console.error(err);
      alert("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: "var(--bg-card)", padding: "1.5rem", borderRadius: "var(--radius-lg)", marginBottom: "2rem" }}>
      <h2 style={{ marginTop: 0, marginBottom: "1.5rem", fontSize: "1.2rem" }}>Add New Task</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: "1rem", alignItems: "start" }}>
        <div>
          <label style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block", marginBottom: "0.4rem" }}>Assign To</label>
          <select
            className="login-input" // Re-use style from login input
            value={employeeId}
            onChange={e => setEmployeeId(e.target.value)}
          >
            {employees.map(emp => (
              <option key={emp._id} value={emp._id}>
                {emp.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block", marginBottom: "0.4rem" }}>Task Title</label>
          <input
            className="login-input" // Re-use style from login input
            placeholder="Enter task title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>
        <div style={{ alignSelf: "end" }}>
          <label style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block", marginBottom: "0.4rem" }}>Due Date</label>
          <input
            type="date"
            className="login-input"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            required
          />
        </div>
        <div style={{ alignSelf: "end" }}>
          <button className="login-submit" type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </button>
        </div>
      </div>
      <div style={{ marginTop: "0.75rem" }}>
        <label style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block", marginBottom: "0.4rem" }}>Description (optional)</label>
        <textarea
          className="login-input" // Re-use style from login input
          rows={2}
          placeholder="Short description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          style={{ width: "100%", resize: "vertical" }}
        />
      </div>
    </form>
  );
}
