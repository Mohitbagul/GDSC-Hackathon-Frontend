import { useEffect, useState } from "react";
import { getDoctorAppointments, getAppointmentsByDoctor } from "../../api/appointment.api";
import { getPatients } from "../../api/patient.api";
import { useAuth } from "../../auth/AuthContext";
import AppointmentDetailsModal from "../modals/AppointmentDetailsModal";
import PatientHistoryModal from "../modals/PatientHistoryModal";

const AppointmentTable = ({ doctorView }) => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const fetchAppointments = async () => {
    try {
      if (doctorView && user) {
        const appointmentsData = await getAppointmentsByDoctor(user.user_id);
        const patientsData = await getPatients();
        setAppointments(appointmentsData);
        setPatients(patientsData);
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [doctorView, user]);

  const openModal = (appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const getPatientName = (patientId) => {
    const patient = patients.find((p) => p.id === patientId);
    return patient ? patient.full_name : `Patient ${patientId}`;
  };

  const getPatientById = (patientId) => {
    return patients.find((p) => p.id === patientId);
  };

  const openHistoryModal = (patientId) => {
    const patient = getPatientById(patientId);
    if (patient) {
      setSelectedPatient(patient);
      setIsHistoryOpen(true);
    }
  };

  const closeHistoryModal = () => {
    setIsHistoryOpen(false);
    setSelectedPatient(null);
  };

  const handleUpdateSuccess = () => {
    fetchAppointments();
  };

  if (loading) return <div>Loading appointments...</div>;

  return (
    <>
      <div style={{ marginTop: "20px" }}>
        <h3>Appointments</h3>
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f0f0f0" }}>
                <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", fontWeight: "bold" }}>
                  ID
                </th>
                <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", fontWeight: "bold" }}>
                  Patient
                </th>
                <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", fontWeight: "bold" }}>
                  Token
                </th>
                <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", fontWeight: "bold" }}>
                  Date
                </th>
                <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", fontWeight: "bold" }}>
                  Status
                </th>
                <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "center", fontWeight: "bold" }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr
                  key={appointment.id}
                  style={{
                    borderBottom: "1px solid #ddd",
                    hover: { backgroundColor: "#f9f9f9" },
                  }}
                >
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>{appointment.id}</td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    <span
                      onClick={() => openHistoryModal(appointment.patient_id)}
                      style={{
                        cursor: "pointer",
                        color: "#6610f2",
                        textDecoration: "underline",
                        fontWeight: "500",
                      }}
                    >
                      {getPatientName(appointment.patient_id)}
                    </span>
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    {appointment.token_number || "N/A"}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    {new Date(appointment.appointment_date).toLocaleDateString()}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        backgroundColor:
                          appointment.status === "COMPLETED"
                            ? "#d4edda"
                            : appointment.status === "CANCELLED"
                            ? "#f8d7da"
                            : "#cfe2ff",
                        color:
                          appointment.status === "COMPLETED"
                            ? "#155724"
                            : appointment.status === "CANCELLED"
                            ? "#721c24"
                            : "#084298",
                      }}
                    >
                      {(appointment.status || "BOOKED")}
                    </span>
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => openModal(appointment)}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#6610f2",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: "bold",
                      }}
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        isOpen={isModalOpen}
        onClose={closeModal}
        onUpdate={handleUpdateSuccess}
        patientName={selectedAppointment ? getPatientName(selectedAppointment.patient_id) : ""}
      />

      <PatientHistoryModal
        isOpen={isHistoryOpen}
        onClose={closeHistoryModal}
        patientId={selectedPatient?.id}
        patientName={selectedPatient?.full_name}
      />
    </>
  );
};

export default AppointmentTable;
