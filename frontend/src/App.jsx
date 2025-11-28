import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import { getCurrentUser } from "./services/auth";

const PrivateRoute = ({ children, role }) => {
  const user = getCurrentUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const HomeRedirect = () => {
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "Admin" ? (
    <Navigate to="/admin" replace />
  ) : (
    <Navigate to="/user" replace />
  );
};

export default function App() {
  return (
    <div className="app-shell">
      <Navbar key={location.pathname} />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/user"
          element={
            <PrivateRoute role="Employee">
              <UserDashboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute role="Admin">
              <AdminDashboardPage />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<HomeRedirect />} />
      </Routes>
    </div>
  );
}
