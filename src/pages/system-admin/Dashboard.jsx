import { useNavigate } from "react-router-dom";
import "./dashboard.css";

const SystemAdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="system-admin-dashboard">
      <div className="dashboard-header">
        <h1>System Admin Dashboard</h1>
        <p className="subtitle">Manage hospitals and their administrators</p>
      </div>
      
      <div className="admin-actions">
        <div className="action-card">
          <div className="card-icon">🏥</div>
          <h3>Create Hospital</h3>
          <p>Add a new hospital to the system with admin credentials</p>
          <button 
            onClick={() => navigate("/system-admin/create-hospital")}
            className="btn btn-primary"
          >
            + Create Hospital
          </button>
        </div>

        <div className="action-card">
          <div className="card-icon">👤</div>
          <h3>Manage Admins</h3>
          <p>View hospitals and create new hospital administrators</p>
          <button 
            onClick={() => navigate("/system-admin/hospital-admins")}
            className="btn btn-primary"
          >
            Manage Admins
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemAdminDashboard;
