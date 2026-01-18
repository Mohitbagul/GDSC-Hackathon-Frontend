import { useState, useEffect } from "react";
import { getAllAppointments } from "../../api/appointment.api";
import { getDoctors } from "../../api/doctor.api";
import { getPatients } from "../../api/patient.api";

const HospitalAdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [appointmentsData, doctorsData, patientsData] = await Promise.all(
          [getAllAppointments(), getDoctors(), getPatients()],
        );
        setAppointments(appointmentsData);
        setFilteredAppointments(appointmentsData);
        setDoctors(doctorsData);
        setPatients(patientsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = appointments;

    if (selectedDoctor) {
      filtered = filtered.filter((apt) => apt.doctor_id === selectedDoctor);
    }

    if (selectedPatient) {
      filtered = filtered.filter((apt) => apt.patient_id === selectedPatient);
    }

    if (selectedDate) {
      filtered = filtered.filter(
        (apt) => apt.appointment_date === selectedDate,
      );
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((apt) => apt.status === selectedStatus);
    }

    setFilteredAppointments(filtered);
  }, [
    selectedDoctor,
    selectedPatient,
    selectedDate,
    selectedStatus,
    appointments,
  ]);

  const clearFilters = () => {
    setSelectedDoctor("");
    setSelectedPatient("");
    setSelectedDate("");
    setSelectedStatus("all");
  };

  const getDoctorName = (docId) => {
    const doc = doctors.find((d) => d.id === docId);
    return doc ? doc.full_name : "Unknown";
  };

  const getPatientName = (patId) => {
    const pat = patients.find((p) => p.id === patId);
    return pat ? pat.full_name : "Unknown";
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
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

        {/* Doctor Filter */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
            Filter by Doctor
          </label>
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxSizing: "border-box",
            }}
          >
            <option value="">All Doctors</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.full_name} - {doc.specialization}
              </option>
            ))}
          </select>
        </div>

        {/* Patient Filter */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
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
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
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
          <label
            style={{
              display: "block",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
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
        <h1 style={{ marginTop: 0, color: "#333" }}>
          📋 All Hospital Appointments
        </h1>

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
            No appointments found matching your filters.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gap: "15px",
              gridTemplateColumns: "repeat(auto-fill, minmax(550px, 1fr))",
            }}
          >
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                style={{
                  backgroundColor: "white",
                  padding: "20px",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  borderLeft: "5px solid #17a2b8",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>
                      Appointment #{appointment.id}
                    </h3>
                  </div>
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
                        appointment.status === "CANCELLED" ||
                        appointment.status === "COMPLETED"
                          ? "white"
                          : "black",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {appointment.status || "BOOKED"}
                  </span>
                </div>

                <div style={{ marginBottom: "10px" }}>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>👨‍⚕️ Doctor:</strong>{" "}
                    {getDoctorName(appointment.doctor_id)}
                  </p>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>👤 Patient:</strong>{" "}
                    {getPatientName(appointment.patient_id)}
                  </p>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>📅 Date:</strong>{" "}
                    {new Date(
                      appointment.appointment_date,
                    ).toLocaleDateString()}
                  </p>
                  <p style={{ margin: "8px 0", color: "#555" }}>
                    <strong>⏰ Time:</strong>{" "}
                    {appointment.appointment_time || "N/A"}
                  </p>
                  {appointment.token_number && (
                    <p style={{ margin: "8px 0", color: "#555" }}>
                      <strong>🎫 Token:</strong> {appointment.token_number}
                    </p>
                  )}
                </div>

                {/* <div
                  style={{
                    marginTop: "15px",
                    paddingTop: "15px",
                    borderTop: "1px solid #eee",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor: "#007bff",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    View Details
                  </button>
                  <button
                    style={{
                      flex: 1,
                      padding: "8px",
                      backgroundColor: "#6c757d",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    Contact
                  </button>
                </div> */}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HospitalAdminAppointments;
