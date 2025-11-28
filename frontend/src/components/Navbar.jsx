import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-title">Employee Task Tracker</div>
      <div className="navbar-links">
        {user && (
          <>
            {user.role === "Admin" && (
              <Link className="navbar-link" to="/admin">
                Admin Dashboard
              </Link>
            )}
            {user.role === "Employee" && (
              <Link className="navbar-link" to="/user">
                My Dashboard
              </Link>
            )}
            <span className="navbar-link">
              {user.name} ({user.role})
            </span>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
        {!user && (
          <Link className="navbar-link" to="/login">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
