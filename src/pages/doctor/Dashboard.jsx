import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Doctor Dashboard</h1>
      <p>View and manage your appointments</p>
      
      <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button 
          onClick={() => navigate("/doctor/appointments")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#6610f2",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          📅 Today's Appointments
        </button>

        <button 
          onClick={() => navigate("/doctor/all-appointments")}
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
          📋 All Appointments
        </button>
      </div>
    </div>
  );
};

export default DoctorDashboard;
