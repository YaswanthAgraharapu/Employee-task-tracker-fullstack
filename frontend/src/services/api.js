import axios from "axios";
import { getToken } from "./auth";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function getDashboardSummary() {
  const res = await api.get("/tasks/summary");
  return res.data;
}

export async function getTasks() {
  const res = await api.get("/tasks");
  return res.data;
}

export async function getEmployeesWithTasks() {
  const res = await api.get("/employees/with-tasks"); // Corrected endpoint
  return res.data;
}

export async function getMeWithTasks() {
  const res = await api.get("/employees/me-with-tasks");
  return res.data;
}

export async function createTask(body) {
  const res = await api.post("/tasks", body);
  return res.data;
}
