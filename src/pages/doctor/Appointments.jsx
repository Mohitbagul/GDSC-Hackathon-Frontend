import { useState, useEffect } from "react";
import { getAppointmentsByDoctor } from "../../api/appointment.api";
import { getPatients } from "../../api/patient.api";
import { useAuth } from "../../auth/AuthContext";
import AppointmentDetailsModal from "../../components/modals/AppointmentDetailsModal";
import PatientHistoryModal from "../../components/modals/PatientHistoryModal";

const DoctorAppointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPatientHistoryOpen, setIsPatientHistoryOpen] = useState(false);
  const [selectedPatientForHistory, setSelectedPatientForHistory] = useState(null);

  // Filter states
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const fetchData = async () => {
    try {
      setLoading(true);
      if (user) {
        const [appointmentsData, patientsData] = await Promise.all([
          getAppointmentsByDoctor(user.user_id),
          getPatients(),
        ]);
        setAppointments(appointmentsData);
        setFilteredAppointments(appointmentsData);
        setPatients(patientsData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  // Apply filters
  useEffect(() => {
    let filtered = appointments;

    if (selectedPatient) {
      filtered = filtered.filter((apt) => apt.patient_id === selectedPatient);
    }

    if (selectedDate) {
      filtered = filtered.filter((apt) => apt.appointment_date === selectedDate);
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((apt) => apt.status === selectedStatus);
    }

    setFilteredAppointments(filtered);
  }, [selectedPatient, selectedDate, selectedStatus, appointments]);

  const clearFilters = () => {
    setSelectedPatient("");
    setSelectedDate("");
    setSelectedStatus("all");
  };

  const getPatientName = (patId) => {
    const pat = patients.find((p) => p.id === patId);
    return pat ? pat.full_name : "Unknown";
  };

  const openModal = (appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const openPatientHistoryModal = (patientId, patientName) => {
    setSelectedPatientForHistory({ id: patientId, name: patientName });
    setIsPatientHistoryOpen(true);
  };

  const closePatientHistoryModal = () => {
    setIsPatientHistoryOpen(false);
    setSelectedPatientForHistory(null);
  };

  const handleUpdateSuccess = () => {
    fetchData();
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Left Filter Panel */}
      <div
        style={{
          position: "sticky",
          top: 0,
          width: "25%",
          height: "80vh",
          backgroundColor: "white",
          padding: "20px",
          boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
          borderRight: "1px solid #ddd",
          overflowY: "auto",
        }}
      >
        <h2 style={{ marginTop: 0, color: "#333" }}>🔍 Filters</h2>

        {/* Patient Filter */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px" }}>
            Filter by Patient
          </label>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxSizing: "border-box",
            }}
          >
            <option value="">All Patients</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.full_name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Filter */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px" }}>
            Filter by Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Status Filter */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px" }}>
            Filter by Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxSizing: "border-box",
            }}
          >
            <option value="all">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={clearFilters}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          Clear All Filters
        </button>

        {/* Summary */}
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#e7f3ff",
            borderRadius: "4px",
            borderLeft: "4px solid #2196F3",
          }}
        >
          <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>Summary</p>
          <p style={{ margin: "5px 0", color: "#555" }}>
            Total Appointments: <strong>{filteredAppointments.length}</strong>
          </p>
          <p style={{ margin: "5px 0", color: "#555" }}>
            Showing <strong>{filteredAppointments.length}</strong> of{" "}
            <strong>{appointments.length}</strong>
          </p>
        </div>
      </div>

      {/* Right Content Panel */}
      <div style={{ width: "75%", padding: "20px", overflowY: "auto" }}>
        <h1 style={{ marginTop: 0, color: "#333" }}>📋 All Appointments</h1>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
            Loading appointments...
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              backgroundColor: "white",
              borderRadius: "4px",
              color: "#666",
            }}
          >
            No appointments found.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gap: "15px",
              gridTemplateColumns: "repeat(auto-fill, minmax(500px, 1fr))",
            }}
          >
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                onClick={() => openModal(appointment)}
                style={{
                  backgroundColor: "white",
                  padding: "20px",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  borderLeft: "5px solid #6610f2",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>
                    Appointment #{appointment.id}
                  </h3>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      backgroundColor:
                        appointment.status === "COMPLETED"
                          ? "#28a745"
                          : appointment.status === "CANCELLED"
                          ? "#dc3545"
                          : "#ffc107",
                      color:
                        appointment.status === "CANCELLED" || appointment.status === "COMPLETED"
                          ? "white"
                          : "black",
                    }}
                  >
                    {(appointment.status || "BOOKED")}
                  </span>
                </div>

                <div style={{ marginBottom: "10px" }}>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>👤 Patient:</strong>{" "}
                    <span
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const patientId = appointment.patient_id;
                        const patientName = getPatientName(patientId);
                        setSelectedPatientForHistory({
                          id: patientId,
                          name: patientName,
                        });
                        setIsPatientHistoryOpen(true);
                      }}
                      style={{
                        cursor: "pointer",
                        textDecoration: "underline",
                        color: "#2196F3",
                        transition: "color 0.2s",
                        display: "inline-block",
                        pointerEvents: "auto",
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.color = "#1565C0";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = "#2196F3";
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      {getPatientName(appointment.patient_id)}
                    </span>
                  </p>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>📅 Date:</strong> {new Date(appointment.appointment_date).toLocaleDateString()}
                  </p>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>⏰ Time:</strong> {appointment.appointment_time || "N/A"}
                  </p>
                  {appointment.token_number && (
                    <p style={{ margin: "8px 0", color: "#555" }}>
                      <strong>🎫 Token:</strong> {appointment.token_number}
                    </p>
                  )}
                </div>

                <div
                  style={{
                    marginTop: "15px",
                    paddingTop: "15px",
                    borderTop: "1px solid #eee",
                  }}
                >
                  <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>
                    💡 Click to view details, add prescription, and update status
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        isOpen={isModalOpen}
        onClose={closeModal}
        onUpdate={handleUpdateSuccess}
        patientName={selectedAppointment ? getPatientName(selectedAppointment.patient_id) : ""}
      />

      {selectedPatientForHistory && (
        <PatientHistoryModal
          isOpen={isPatientHistoryOpen}
          onClose={() => {
            setIsPatientHistoryOpen(false);
            setSelectedPatientForHistory(null);
          }}
          patientId={selectedPatientForHistory.id}
          patientName={selectedPatientForHistory.name}
        />
      )}
    </div>
  );
};

export default DoctorAppointments;
