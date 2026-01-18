import { useEffect, useState } from "react";
import { getDoctors } from "../../api/doctor.api";

const DoctorTable = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  if (loading) return <div>Loading doctors...</div>;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Doctors List</h3>
      {doctors.length === 0 ? (
        <p>No doctors created yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>ID</th>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Full Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Email</th>
              <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Specialization</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{doctor.id}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{doctor.full_name}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{doctor.email}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{doctor.specialization}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DoctorTable;
