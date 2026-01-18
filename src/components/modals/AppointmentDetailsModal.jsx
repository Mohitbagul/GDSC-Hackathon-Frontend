import { useState, useEffect } from "react";
import { updateAppointment } from "../../api/appointment.api";

const AppointmentDetailsModal = ({ appointment, isOpen, onClose, onUpdate, patientName }) => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [prescriptionName, setPrescriptionName] = useState("");
  const [prescriptionDosage, setPrescriptionDosage] = useState("");
  const [prescriptionTime, setPrescriptionTime] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("BOOKED");
  const [loading, setLoading] = useState(false);

  // Pre-populate modal with existing appointment data
  useEffect(() => {
    if (appointment && isOpen) {
      setStatus(appointment.status || "BOOKED");
      setNote(appointment.note || "");

      // Handle prescriptions - could be array of objects or strings
      if (appointment.prescription && Array.isArray(appointment.prescription)) {
        setPrescriptions(appointment.prescription);
      } else {
        setPrescriptions([]);
      }

      // Reset form fields
      setPrescriptionName("");
      setPrescriptionDosage("");
      setPrescriptionTime("");
    }
  }, [appointment, isOpen]);

  const addPrescription = () => {
    if (prescriptionName.trim() && prescriptionDosage.trim() && prescriptionTime.trim()) {
      const newPrescription = {
        name: prescriptionName.trim(),
        dosage: prescriptionDosage.trim(),
        time: prescriptionTime.trim(),
      };
      setPrescriptions([...prescriptions, newPrescription]);
      setPrescriptionName("");
      setPrescriptionDosage("");
      setPrescriptionTime("");
    }
  };

  const removePrescription = (index) => {
    setPrescriptions(prescriptions.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const updateData = {
        status,
        prescription: prescriptions.length > 0 ? prescriptions : undefined,
        note: note.trim() ? note : undefined,
      };

      await updateAppointment(appointment.id, updateData);
      alert("Appointment updated successfully!");
      onUpdate();
      onClose();
    } catch (error) {
      console.error("Error updating appointment:", error);
      alert("Failed to update appointment");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !appointment) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "30px",
          maxWidth: "600px",
          width: "90%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ margin: 0, color: "#333" }}>📋 Appointment Details</h2>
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

        {/* Appointment Info */}
        <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "6px", marginBottom: "20px" }}>
          <p style={{ margin: "5px 0", color: "#555" }}>
            <strong>👤 Patient:</strong> {patientName || "Unknown"}
          </p>
          <p style={{ margin: "5px 0", color: "#555" }}>
            <strong>📅 Date:</strong> {new Date(appointment.appointment_date).toLocaleDateString()}
          </p>
          <p style={{ margin: "5px 0", color: "#555" }}>
            <strong>🎫 Token:</strong> {appointment.token_number || "N/A"}
          </p>
        </div>

        {/* Status Dropdown */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              fontSize: "14px",
              backgroundColor: "white",
              cursor: "pointer",
            }}
          >
            <option value="BOOKED">Booked</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        {/* Prescription Section */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>
            💊 Prescription
          </label>

          {/* Prescription Input Fields */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
            <input
              type="text"
              value={prescriptionName}
              onChange={(e) => setPrescriptionName(e.target.value)}
              placeholder="Medicine name"
              style={{
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            />
            <input
              type="text"
              value={prescriptionDosage}
              onChange={(e) => setPrescriptionDosage(e.target.value)}
              placeholder="Dosage (e.g., 500mg, 2 tablets)"
              style={{
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <input
              type="text"
              value={prescriptionTime}
              onChange={(e) => setPrescriptionTime(e.target.value)}
              placeholder="When to take (e.g., Morning after breakfast)"
              style={{
                flex: 1,
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            />
            <button
              type="button"
              onClick={addPrescription}
              disabled={!prescriptionName.trim() || !prescriptionDosage.trim() || !prescriptionTime.trim()}
              style={{
                padding: "10px 15px",
                backgroundColor: prescriptionName.trim() && prescriptionDosage.trim() && prescriptionTime.trim() ? "#28a745" : "#ccc",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: prescriptionName.trim() && prescriptionDosage.trim() && prescriptionTime.trim() ? "pointer" : "not-allowed",
                fontSize: "12px",
                fontWeight: "bold",
                whiteSpace: "nowrap",
              }}
            >
              + Add
            </button>
          </div>

          {/* Prescription List */}
          {prescriptions.length > 0 && (
            <div style={{ marginBottom: "10px" }}>
              {prescriptions.map((prescription, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px",
                    backgroundColor: "#f0f8ff",
                    border: "1px solid #bbb",
                    borderRadius: "4px",
                    marginBottom: "8px",
                  }}
                >
                  <span style={{ color: "#333", fontSize: "14px" }}>
                    {index + 1}. <strong>{prescription.name}</strong> - {prescription.dosage}
                    <br />
                    <span style={{ fontSize: "12px", color: "#666" }}>⏰ {prescription.time}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removePrescription(index)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#dc3545",
                      cursor: "pointer",
                      fontSize: "18px",
                      padding: "0 5px",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Note Section */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>
            📝 Note
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add any notes for this appointment..."
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              fontSize: "14px",
              fontFamily: "Arial, sans-serif",
              resize: "vertical",
              minHeight: "80px",
              boxSizing: "border-box",
            }}
          />
          <p style={{ margin: "5px 0 0 0", fontSize: "12px", color: "#666" }}>
            {note.length}/500 characters
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "14px",
              fontWeight: "bold",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Updating..." : "✓ Save Changes"}
          </button>
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetailsModal;
