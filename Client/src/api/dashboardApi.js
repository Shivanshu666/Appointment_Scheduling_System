import api from "./axios";

/* ================= DASHBOARD ================= */

// Fetch dashboard stats
export const fetchDashboardStats = async () => {
  return api.get("/dashboard/stats");
};

// Fetch upcoming appointments by date
export const fetchUpcomingAppointments = async (date) => {
  return api.get(`/dashboard/upcoming/${date}`);
};
