import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, getCurrentUser } from "../services/auth";

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("Employee");
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  React.useEffect(() => {
    // If user is already logged in, redirect them
    if (getCurrentUser()) navigate("/");
  }, [navigate]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    // Add validation to prevent submitting an empty form
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }
    try {
      const user = await login(form.email, form.password);
      if (user.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const setUserMode = role => {
    setMode(role);
    if (role === "Admin") {
      setForm({ email: "admin@prou.com", password: "Admin@123" }); // Correct password from seed
    } else {
      setForm({ email: "alice@prou.com", password: "User@123" }); // Correct password from seed
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">ProU Tech</h1>
        <p className="login-subtitle">Sign in to access your dashboard</p>
        <div
          style={{
            display: "flex",
            marginBottom: "1.5rem",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-pill)",
            overflow: "hidden"
          }}
        >
          <button
            type="button"
            onClick={() => setUserMode("Employee")}
            style={{
              flex: 1, padding: "0.6rem", border: "none", cursor: "pointer",
              background: mode === "Employee" ? "var(--accent-primary)" : "transparent",
              color: "white"
            }}
          >
            User Sign-In
          </button>
          <button
            type="button"
            onClick={() => setUserMode("Admin")}
            style={{
              flex: 1, padding: "0.6rem", border: "none", cursor: "pointer",
              background: mode === "Admin" ? "var(--accent-primary)" : "transparent",
              color: "white"
            }}
          >
            Admin Sign-In
          </button>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            name="email"
            type="email"
            className="login-input"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            className="login-input"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          {error && <div style={{ color: "var(--danger)", fontSize: "0.85rem", textAlign: "center" }}>{error}</div>}
          <button type="submit" className="login-submit">
            Sign In as {mode}
          </button>
        </form>
      </div>
    </div>
  );
}
