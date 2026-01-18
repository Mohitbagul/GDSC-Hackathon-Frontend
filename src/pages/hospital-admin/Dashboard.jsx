import { useNavigate } from "react-router-dom";

const HospitalAdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Hospital Admin Dashboard</h1>
      <p>Manage doctors, receptionists, and appointments</p>
      
      <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button 
          onClick={() => navigate("/hospital-admin/doctors")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          + Add Doctor
        </button>
        
        <button 
          onClick={() => navigate("/hospital-admin/receptionists")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#17a2b8",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          + Add Receptionist
        </button>

        <button 
          onClick={() => navigate("/hospital-admin/appointments")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          📋 View All Appointments
        </button>
      </div>
    </div>
  );
};

export default HospitalAdminDashboard;
