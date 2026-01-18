import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "../styles/sidebar.css";

const Sidebar = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {user.role === "SYSTEM_ADMIN" && (
            <>
              <li><Link to="/system-admin" className="sidebar-link">📊 Dashboard</Link></li>
              <li><Link to="/system-admin/create-hospital" className="sidebar-link">🏥 Create Hospital</Link></li>
            </>
          )}

          {user.role === "HOSPITAL_ADMIN" && (
            <>
              <li><Link to="/hospital-admin" className="sidebar-link">📊 Dashboard</Link></li>
              <li><Link to="/hospital-admin/doctors" className="sidebar-link">👨‍⚕️ Doctors</Link></li>
              <li><Link to="/hospital-admin/receptionists" className="sidebar-link">👩‍💼 Receptionists</Link></li>
              <li><Link to="/hospital-admin/appointments" className="sidebar-link">📅 Appointments</Link></li>
            </>
          )}

          {user.role === "RECEPTIONIST" && (
            <>
              <li><Link to="/receptionist" className="sidebar-link">📊 Dashboard</Link></li>
              <li><Link to="/receptionist/patients" className="sidebar-link">👥 Patients</Link></li>
              <li><Link to="/receptionist/appointments" className="sidebar-link">📅 Appointments</Link></li>
              <li><Link to="/receptionist/all-appointments" className="sidebar-link">📋 All Appointments</Link></li>
            </>
          )}

          {user.role === "DOCTOR" && (
            <>
              <li><Link to="/doctor" className="sidebar-link">📊 Dashboard</Link></li>
              <li><Link to="/doctor/appointments" className="sidebar-link">📅 Today's Appointments</Link></li>
              <li><Link to="/doctor/all-appointments" className="sidebar-link">📋 All Appointments</Link></li>
            </>
          )}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

