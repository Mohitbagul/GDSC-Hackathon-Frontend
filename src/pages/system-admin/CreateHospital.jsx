import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createHospital } from "../../api/hospital.api";
import "./forms.css";

const CreateHospital = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    address: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
      if (!form.name || !form.address || !form.email || !form.password) {
        throw new Error("All fields are required");
      }

      if (form.password.length < 8) {
        throw new Error("Password must be at least 8 characters");
      }

      await createHospital(form);
      setSuccess("Hospital created successfully!");
      setForm({ name: "", address: "", email: "", password: "" });
      
      setTimeout(() => {
        navigate("/system-admin");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to create hospital");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <h2>Create New Hospital</h2>
          <p className="form-subtitle">Add a new hospital to the system</p>
        </div>
        
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="hospital-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Hospital Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter hospital name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Address *</label>
              <input
                id="address"
                name="address"
                type="text"
                placeholder="Enter hospital address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Hospital Admin Email *</label>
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
              <label htmlFor="password">Admin Password *</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password (min 8 characters)"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? "Creating..." : "Create Hospital"}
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
      </div>
    </div>
  );
};

export default CreateHospital;
