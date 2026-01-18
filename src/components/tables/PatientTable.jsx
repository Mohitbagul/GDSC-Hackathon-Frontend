import { useEffect, useState } from "react";
import { getPatients } from "../../api/patient.api";

const PatientTable = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await getPatients();
        setPatients(data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  if (loading) return <div>Loading patients...</div>;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Patients List</h3>
      {patients.length === 0 ? (
        <p>No patients created yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>ID</th>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Full Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Phone</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{patient.id}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{patient.full_name}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{patient.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PatientTable;
