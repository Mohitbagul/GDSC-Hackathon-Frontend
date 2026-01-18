import { useState } from "react";
import { createDoctor } from "../../api/doctor.api";

const DoctorForm = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    full_name: "",
    specialization: "",
  });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createDoctor(form);
      alert("Doctor created successfully!");
      // Reset form
      setForm({ email: "", password: "", full_name: "", specialization: "" });
      // Reload the page to show updated list
      window.location.reload();
    } catch (error) {
      console.error("Error creating doctor:", error);
      alert("Failed to create doctor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ 
      padding: "20px", 
      border: "1px solid #ddd", 
      borderRadius: "4px",
      maxWidth: "400px",
      backgroundColor: "#f9f9f9"
    }}>
      <h3>Add New Doctor</h3>
      <input 
        placeholder="Full Name" 
        value={form.full_name}
        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
        required
        style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
      />
      <input 
        placeholder="Email" 
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
        style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
      />
      <input 
        type="password" 
        placeholder="Password" 
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
        style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
      />
      <input 
        placeholder="Specialization" 
        value={form.specialization}
        onChange={(e) => setForm({ ...form, specialization: e.target.value })}
        required
        style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
      />
      <button 
        type="submit" 
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.6 : 1
        }}
      >
        {loading ? "Adding..." : "Add Doctor"}
      </button>
    </form>
  );
};

export default DoctorForm;
