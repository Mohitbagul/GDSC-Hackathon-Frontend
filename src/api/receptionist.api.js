import api from "./axios";

export const createReceptionist = async (data) => {
  const response = await api.post("/receptionists", data);
  return response.data;
};

export const getReceptionists = async () => {
  const response = await api.get("/receptionists");
  return response.data;
};
