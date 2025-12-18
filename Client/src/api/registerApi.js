import api from "./axios";

/* ================= REGISTER USER ================= */

export const registerUser = async (payload) => {
  return api.post("/registerUser/insertUser", payload);
};
