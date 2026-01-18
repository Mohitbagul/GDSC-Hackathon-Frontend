import { useEffect, useState } from "react";
import ReceptionistForm from "../../components/forms/ReceptionistForm";
import { getReceptionists } from "../../api/receptionist.api";

const Receptionists = () => {
  const [receptionists, setReceptionists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReceptionists = async () => {
      try {
        const data = await getReceptionists();
        setReceptionists(data);
      } catch (error) {
        console.error("Error fetching receptionists:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReceptionists();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Receptionists</h2>
      <ReceptionistForm />
      
      <div style={{ marginTop: "30px" }}>
        <h3>Receptionists List</h3>
        {loading ? (
          <div>Loading receptionists...</div>
        ) : receptionists.length === 0 ? (
          <p>No receptionists created yet.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f0f0f0" }}>
                <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>ID</th>
                <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Full Name</th>
                <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {receptionists.map((receptionist) => (
                <tr key={receptionist.id}>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{receptionist.id}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{receptionist.full_name}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{receptionist.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Receptionists;
