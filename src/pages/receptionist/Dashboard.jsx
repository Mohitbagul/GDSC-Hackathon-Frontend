import { useNavigate } from "react-router-dom";

const ReceptionistDashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Receptionist Dashboard</h1>
      <p>Manage patients & appointments</p>
      
      <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button 
          onClick={() => navigate("/receptionist/patients")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#ffc107",
            color: "black",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          + Add Patient
        </button>
        
        <button 
          onClick={() => navigate("/receptionist/appointments")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          + Book Appointment
        </button>

        <button 
          onClick={() => navigate("/receptionist/all-appointments")}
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

export default ReceptionistDashboard;
