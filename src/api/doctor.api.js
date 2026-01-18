import api from "./axios";

export const createDoctor = async (data) => {
  const response = await api.post("/doctors", data);
  return response.data;
};

export const getDoctors = async () => {
  const response = await api.get("/doctors");
  return response.data;
};
