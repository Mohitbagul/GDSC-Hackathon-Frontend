import api from "./axios";

export const createHospital = async (data) => {
  const response = await api.post("/hospitals", data);
  return response.data;
};

export const getHospitals = async () => {
  const response = await api.get("/hospitals/");
  // Handle both array and object responses
  if (Array.isArray(response.data)) {
    return response.data;
  }
  return response.data || [];
};

export const getHospitalById = async (hospitalId) => {
  const response = await api.get(`/hospitals/${hospitalId}`);
  return response.data;
};

export const getHospitalAdmins = async (hospitalId) => {
  const response = await api.get(`/hospitals/${hospitalId}/admins`);
  return response.data;
};
