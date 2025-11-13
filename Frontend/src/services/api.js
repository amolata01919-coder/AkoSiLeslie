import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // Laravel backend API
  withCredentials: true,
});

export const loginAdmin = (data) => api.post("/login", data);
export const fetchRooms = () => api.get("/rooms");
export const fetchTenants = () => api.get("/tenants");
export const fetchPayments = () => api.get("/payments");
export const addReminder = (data) => api.post("/reminders", data);

export default api;
