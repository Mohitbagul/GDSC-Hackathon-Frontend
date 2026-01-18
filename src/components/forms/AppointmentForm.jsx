import { useState, useEffect } from "react";
import { createAppointment } from "../../api/appointment.api";
import { getDoctors } from "../../api/doctor.api";
import { getPatients } from "../../api/patient.api";

const AppointmentForm = () => {
  const [form, setForm] = useState({
    doctor_id: "",
    doctor_name: "",
    patient_id: "",
    patient_name: "",
    appointment_date: "",
  });
  const [loading, setLoading] = useState(false);
  const [doctorSearch, setDoctorSearch] = useState("");
  const [patientSearch, setPatientSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [showDoctorDropdown, setShowDoctorDropdown] = useState(false);
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);

  // Fetch doctors and patients on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [doctorsData, patientsData] = await Promise.all([
          getDoctors(),
          getPatients(),
        ]);
        setDoctors(doctorsData);
        setPatients(patientsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // Filter doctors based on search
  useEffect(() => {
    if (doctorSearch.trim()) {
      const filtered = doctors.filter(
        (doc) =>
          doc.full_name.toLowerCase().includes(doctorSearch.toLowerCase()) ||
          doc.specialization.toLowerCase().includes(doctorSearch.toLowerCase())
      );
      setFilteredDoctors(filtered);
      setShowDoctorDropdown(true);
    } else {
      setFilteredDoctors([]);
      setShowDoctorDropdown(false);
    }
  }, [doctorSearch, doctors]);

  // Filter patients based on search
  useEffect(() => {
    if (patientSearch.trim()) {
      const filtered = patients.filter(
        (patient) =>
          patient.full_name.toLowerCase().includes(patientSearch.toLowerCase()) ||
          patient.phone.toLowerCase().includes(patientSearch.toLowerCase())
      );
      setFilteredPatients(filtered);
      setShowPatientDropdown(true);
    } else {
      setFilteredPatients([]);
      setShowPatientDropdown(false);
    }
  }, [patientSearch, patients]);

  const selectDoctor = (doctor) => {
    setForm({ ...form, doctor_id: doctor.id, doctor_name: doctor.full_name });
    setDoctorSearch(doctor.full_name);
    setShowDoctorDropdown(false);
  };

  const selectPatient = (patient) => {
    setForm({ ...form, patient_id: patient.id, patient_name: patient.full_name });
    setPatientSearch(patient.full_name);
    setShowPatientDropdown(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.doctor_id || !form.patient_id || !form.appointment_date) {
      alert("Please select doctor, patient, and date");
      return;
    }

    setLoading(true);
    try {
      await createAppointment({
        doctor_id: form.doctor_id,
        patient_id: form.patient_id,
        appointment_date: form.appointment_date,
      });
      alert("Appointment booked successfully!");
      setForm({
        doctor_id: "",
        doctor_name: "",
        patient_id: "",
        patient_name: "",
        appointment_date: "",
      });
      setDoctorSearch("");
      setPatientSearch("");
      window.location.reload();
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        maxWidth: "450px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3>📅 Book New Appointment</h3>

      {/* Doctor Search */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
          Search Doctor
        </label>
        <input
          placeholder="Search by name or specialization..."
          value={doctorSearch}
          onChange={(e) => setDoctorSearch(e.target.value)}
          onFocus={() => doctorSearch && setShowDoctorDropdown(true)}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        {showDoctorDropdown && filteredDoctors.length > 0 && (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "4px",
              maxHeight: "200px",
              overflowY: "auto",
              marginTop: "5px",
              backgroundColor: "white",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                onClick={() => selectDoctor(doc)}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  borderBottom: "1px solid #f0f0f0",
                  backgroundColor: form.doctor_id === doc.id ? "#e8f4f8" : "white",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#f0f0f0")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor =
                    form.doctor_id === doc.id ? "#e8f4f8" : "white")
                }
              >
                <strong>{doc.full_name}</strong> - {doc.specialization}
              </div>
            ))}
          </div>
        )}
        {form.doctor_id && (
          <div style={{ marginTop: "8px", color: "#28a745", fontSize: "12px" }}>
            ✓ Selected: {form.doctor_name}
          </div>
        )}
      </div>

      {/* Patient Search */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
          Search Patient
        </label>
        <input
          placeholder="Search by name or phone..."
          value={patientSearch}
          onChange={(e) => setPatientSearch(e.target.value)}
          onFocus={() => patientSearch && setShowPatientDropdown(true)}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        {showPatientDropdown && filteredPatients.length > 0 && (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "4px",
              maxHeight: "200px",
              overflowY: "auto",
              marginTop: "5px",
              backgroundColor: "white",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                onClick={() => selectPatient(patient)}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  borderBottom: "1px solid #f0f0f0",
                  backgroundColor: form.patient_id === patient.id ? "#e8f4f8" : "white",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#f0f0f0")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor =
                    form.patient_id === patient.id ? "#e8f4f8" : "white")
                }
              >
                <strong>{patient.full_name}</strong> - {patient.phone}
              </div>
            ))}
          </div>
        )}
        {form.patient_id && (
          <div style={{ marginTop: "8px", color: "#28a745", fontSize: "12px" }}>
            ✓ Selected: {form.patient_name}
          </div>
        )}
      </div>

      {/* Appointment Date */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>
          Appointment Date
        </label>
        <input
          type="date"
          value={form.appointment_date}
          onChange={(e) => setForm({ ...form, appointment_date: e.target.value })}
          required
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || !form.doctor_id || !form.patient_id}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor:
            loading || !form.doctor_id || !form.patient_id
              ? "not-allowed"
              : "pointer",
          opacity: loading || !form.doctor_id || !form.patient_id ? 0.6 : 1,
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        {loading ? "Booking..." : "Book Appointment"}
      </button>
    </form>
  );
};

export default AppointmentForm;
