import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { registerHospitalAdmin } from "../../api/auth.api";
import { getHospitals } from "../../api/hospital.api";
import "./forms.css";

const CreateHospitalAdmin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    hospital_id: "",
  });
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingHospitals, setFetchingHospitals] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      setFetchingHospitals(true);
      const response = await getHospitals();
      setHospitals(response || []);
    } catch (err) {
      setError("Failed to fetch hospitals");
    } finally {
      setFetchingHospitals(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (!form.email || !form.password || !form.hospital_id) {
        throw new Error("All fields are required");
      }

      const response = await registerHospitalAdmin(
        form.email,
        form.password,
        form.hospital_id
      );

      setSuccess(`Hospital admin created successfully! User ID: ${response.user_id}`);
      setForm({ email: "", password: "", hospital_id: "" });
      
      setTimeout(() => {
        navigate("/system-admin");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to create hospital admin");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Create Hospital Admin</h2>
        
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {fetchingHospitals ? (
          <div className="loading">Loading hospitals...</div>
        ) : hospitals.length === 0 ? (
          <div className="alert alert-warning">
            No hospitals found. Please create a hospital first.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="hospital-admin-form">
            <div className="form-group">
              <label htmlFor="hospital_id">Select Hospital</label>
              <select
                id="hospital_id"
                name="hospital_id"
                value={form.hospital_id}
                onChange={handleChange}
                required
              >
                <option value="">-- Select a Hospital --</option>
                {hospitals.map((hospital) => (
                  <option key={hospital.id} value={hospital.id}>
                    {hospital.name} ({hospital.address})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email">Admin Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter admin email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Admin Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter admin password (min 8 characters)"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? "Creating..." : "Create Hospital Admin"}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => navigate("/system-admin")}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CreateHospitalAdmin;
