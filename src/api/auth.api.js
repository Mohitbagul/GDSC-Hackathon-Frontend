import api from "./axios";

export const login = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

export const registerHospitalAdmin = async (email, password, hospitalId) => {
  const response = await api.post("/auth/register-hospital-admin", {
    email,
    password,
    hospital_id: hospitalId,
  });
  return response.data;
};
