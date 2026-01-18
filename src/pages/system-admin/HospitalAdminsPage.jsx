import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getHospitals } from "../../api/hospital.api";
import CreateAdminModal from "./CreateAdminModal";
import "./hospital-admins.css";

const HospitalAdminsPage = () => {
  const navigate = useNavigate();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [admins, setAdmins] = useState({});

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getHospitals();
      
      // Handle different response formats
      let hospitalsList = [];
      if (Array.isArray(response)) {
        hospitalsList = response;
      } else if (response && typeof response === 'object') {
        // If wrapped in object, try common keys
        hospitalsList = response.hospitals || response.data || response.results || [];
      }
      
      console.log("Hospitals fetched:", hospitalsList);
      setHospitals(hospitalsList);
      
      // Initialize admins data structure
      const adminsData = {};
      (hospitalsList || []).forEach((hospital) => {
        adminsData[hospital.id] = hospital.admins || [];
      });
      setAdmins(adminsData);
    } catch (err) {
      const errorMsg = err.response?.data?.detail || err.message || "Failed to fetch hospitals";
      setError(errorMsg);
      console.error("Error fetching hospitals:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (hospital) => {
    setSelectedHospital(hospital);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedHospital(null);
  };

  const handleAdminCreated = (response) => {
    // Refresh the hospitals list
    fetchHospitals();
  };

  if (loading) {
    return (
      <div className="hospitals-admin-container">
        <div className="loading-spinner">Loading hospitals...</div>
      </div>
    );
  }

  return (
    <div className="hospitals-admin-container">
      <div className="header">
        <h1>Manage Hospital Admins</h1>
        <button 
          className="btn btn-secondary"
          onClick={() => navigate("/system-admin")}
        >
          ← Back to Dashboard
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
          <button 
            onClick={fetchHospitals}
            style={{marginLeft: '10px', padding: '5px 10px', cursor: 'pointer'}}
          >
            Retry
          </button>
        </div>
      )}

      {hospitals.length === 0 && !error ? (
        <div>
          <div className="alert alert-warning">
            No hospitals found. Please create a hospital first.
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => navigate("/system-admin/create-hospital")}
            style={{marginTop: '20px', maxWidth: '200px'}}
          >
            + Create Hospital
          </button>
        </div>
      ) : (
        <div className="hospitals-list">
          {hospitals.map((hospital) => (
            <div key={hospital.id} className="hospital-card">
              <div className="hospital-header">
                <div className="hospital-info">
                  <h2>{hospital.name}</h2>
                  <p className="hospital-address">{hospital.address}</p>
                  <p className="hospital-email">{hospital.email}</p>
                </div>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleOpenModal(hospital)}
                >
                  + Add Admin
                </button>
              </div>

              <div className="admins-section">
                <h3>Administrators</h3>
                {admins[hospital.id] && admins[hospital.id].length > 0 ? (
                  <div className="admins-list">
                    {admins[hospital.id].map((admin, index) => (
                      <div key={index} className="admin-item">
                        <div className="admin-info">
                          <p className="admin-email">{admin.email}</p>
                          <p className="admin-id">ID: {admin.id}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-admins">No admins created yet</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedHospital && (
        <CreateAdminModal
          hospital={selectedHospital}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSuccess={handleAdminCreated}
        />
      )}
    </div>
  );
};

export default HospitalAdminsPage;
