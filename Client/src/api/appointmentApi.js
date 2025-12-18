import api from "./axios";

/* ================= USERS ================= */

// Fetch all users
export const fetchUsers = async () => {
  return api.get("/registerUser/showUser");
};

/* ================= APPOINTMENTS ================= */

// Fetch booked slots by date
export const fetchBookedSlots = async (date) => {
  if (!date) return Promise.resolve({ data: { status: 1, bookedSlots: [] } });

  return api.get(
    `/appoinmentUser/appointments/booked-slots?date=${date}`
  );
};

// Book appointment
export const bookAppointment = async (payload) => {
  return api.post(
    "/appoinmentUser/appointments/book",
    payload
  );
};
