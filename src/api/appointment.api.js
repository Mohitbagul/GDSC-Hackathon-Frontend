import api from "./axios";

export const createAppointment = async (data) => {
  const response = await api.post("/appointments", data);
  return response.data;
};

export const getDoctorAppointments = async (doctorId, date) => {
  const response = await api.get(
    `/appointments/doctor/${doctorId}?appointment_date=${date}`
  );
  return response.data;
};

export const getAllAppointments = async () => {
  const response = await api.get("/appointments");
  return response.data;
};

export const getAppointmentsByPatient = async (patientId) => {
  const response = await api.get(`/appointments/patient/${patientId}`);
  return response.data;
};

export const getAppointmentsByDoctor = async (doctorId) => {
  const response = await api.get(`/appointments/doctor/${doctorId}`);
  return response.data;
};

export const getAppointmentsByDateRange = async (startDate, endDate) => {
  const response = await api.get(
    `/appointments?start_date=${startDate}&end_date=${endDate}`
  );
  return response.data;
};

export const updateAppointment = async (appointmentId, data) => {
  const response = await api.put(`/appointments/${appointmentId}`, data);
  return response.data;
};
