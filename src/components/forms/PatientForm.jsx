import { useState } from "react";
import { createPatient } from "../../api/patient.api";

const PatientForm = () => {
  const [form, setForm] = useState({ full_name: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createPatient(form);
      alert("Patient created successfully!");
      // Reset form
      setForm({ full_name: "", phone: "" });
      // Reload the page to show updated list
      window.location.reload();
    } catch (error) {
      console.error("Error creating patient:", error);
      alert("Failed to create patient");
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
      <h3>Add New Patient</h3>
      <input 
        placeholder="Full Name" 
        value={form.full_name}
        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
        required
        style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
      />
      <input 
        placeholder="Phone" 
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        required
        style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
      />
      <button 
        type="submit" 
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#ffc107",
          color: "black",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.6 : 1
        }}
      >
        {loading ? "Adding..." : "Add Patient"}
      </button>
    </form>
  );
};

export default PatientForm;
