import api from "./axios";

/* ================= MANAGE APPOINTMENTS ================= */

// Fetch all appointments
export const fetchAllAppointments = async () => {
  return api.get("/appoinmentUser/appointments/bookedShow");
};

// Update appointment
export const updateAppointment = async (id, payload) => {
  return api.put(
    `/appoinmentUser/appointments/updateUser/${id}`,
    payload
  );
};

// Delete appointment
export const deleteAppointment = async (id) => {
  return api.delete(
    `/appoinmentUser/appointments/delete/${id}`
  );
};
