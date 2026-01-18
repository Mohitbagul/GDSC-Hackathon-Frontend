import { useState } from "react";
import { registerHospitalAdmin } from "../../api/auth.api";
import "./admin-modal.css";

const CreateAdminModal = ({ hospital, isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({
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
      if (!form.email || !form.password) {
        throw new Error("All fields are required");
      }

      const response = await registerHospitalAdmin(
        form.email,
        form.password,
        hospital.id
      );

      setSuccess("Admin created successfully!");
      setForm({ email: "", password: "" });
      
      setTimeout(() => {
        onSuccess(response);
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to create admin");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Create Admin for {hospital?.name}</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="admin-form">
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
                placeholder="Enter admin password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? "Creating..." : "Create Admin"}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateAdminModal;
