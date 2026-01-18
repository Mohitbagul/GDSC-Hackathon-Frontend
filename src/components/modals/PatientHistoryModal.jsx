import { useState, useEffect } from "react";
import { getAppointmentsByPatient } from "../../api/appointment.api";

const PatientHistoryModal = ({ isOpen, onClose, patientId, patientName }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    if (!patientId || loading) return;
    setLoading(true);
    try {
      const data = await getAppointmentsByPatient(patientId);
      setHistory(data || []);
    } catch (error) {
      console.error("Error fetching patient history:", error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && patientId) {
      setHistory([]);
      fetchHistory();
    }
  }, [isOpen, patientId]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "400px",
        height: "100vh",
        backgroundColor: "white",
        boxShadow: "-2px 0 10px rgba(0,0,0,0.1)",
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        animation: "slideIn 0.3s ease",
      }}
    >
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>

      {/* Header */}
      <div
        style={{
          padding: "20px",
          borderBottom: "1px solid #ddd",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#f8f9fa",
        }}
      >
        <div>
          <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>Patient History</h3>
          <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>{patientName}</p>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
            color: "#666",
          }}
        >
          ✕
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        {loading ? (
          <div style={{ textAlign: "center", color: "#666" }}>Loading...</div>
        ) : history.length === 0 ? (
          <div style={{ textAlign: "center", color: "#999" }}>No appointment history</div>
        ) : (
          history.map((apt) => (
            <div
              key={apt.id}
              style={{
                backgroundColor: "#f8f9fa",
                padding: "15px",
                borderRadius: "6px",
                marginBottom: "15px",
                borderLeft: "4px solid #6610f2",
              }}
            >
              <p style={{ margin: "0 0 8px 0", fontWeight: "bold", color: "#333" }}>
                Appointment #{apt.id}
              </p>
              <p style={{ margin: "5px 0", fontSize: "13px", color: "#555" }}>
                <strong>📅 Date:</strong> {new Date(apt.appointment_date).toLocaleDateString()}
              </p>
              <p style={{ margin: "5px 0", fontSize: "13px", color: "#555" }}>
                <strong>⏰ Time:</strong> {apt.appointment_time || "N/A"}
              </p>
              <p style={{ margin: "5px 0", fontSize: "13px", color: "#555" }}>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "2px 8px",
                    borderRadius: "10px",
                    backgroundColor:
                      apt.status === "COMPLETED"
                        ? "#d4edda"
                        : apt.status === "CANCELLED"
                        ? "#f8d7da"
                        : "#cfe2ff",
                    color:
                      apt.status === "COMPLETED"
                        ? "#155724"
                        : apt.status === "CANCELLED"
                        ? "#721c24"
                        : "#084298",
                    fontSize: "12px",
                  }}
                >
                  {(apt.status || "BOOKED")}
                </span>
              </p>
              {apt.token_number && (
                <p style={{ margin: "5px 0", fontSize: "13px", color: "#555" }}>
                  <strong>🎫 Token:</strong> {apt.token_number}
                </p>
              )}
              {apt.reason && (
                <p style={{ margin: "5px 0", fontSize: "13px", color: "#555" }}>
                  <strong>📝 Reason:</strong> {apt.reason}
                </p>
              )}
              {apt.appointment_type && (
                <p style={{ margin: "5px 0", fontSize: "13px", color: "#555" }}>
                  <strong>🏥 Type:</strong> {apt.appointment_type}
                </p>
              )}
              {apt.prescription && apt.prescription.length > 0 && (
                <div style={{ margin: "8px 0" }}>
                  <p style={{ margin: "0 0 5px 0", fontSize: "13px", fontWeight: "bold", color: "#333" }}>
                    💊 Prescriptions:
                  </p>
                  {apt.prescription.map((presc, idx) => (
                    <p
                      key={idx}
                      style={{
                        margin: "3px 0 3px 15px",
                        fontSize: "12px",
                        color: "#555",
                      }}
                    >
                      • {typeof presc === "object" ? `${presc.name} - ${presc.dosage} (${presc.time})` : presc}
                    </p>
                  ))}
                </div>
              )}
              {apt.note && (
                <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "#666", fontStyle: "italic" }}>
                  <strong>📌 Note:</strong> {apt.note}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PatientHistoryModal;
