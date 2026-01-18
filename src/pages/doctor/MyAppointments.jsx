import { useEffect, useState } from "react";
import { getAppointmentsByDoctor } from "../../api/appointment.api";
import { getPatients } from "../../api/patient.api";
import { useAuth } from "../../auth/AuthContext";
import AppointmentDetailsModal from "../../components/modals/AppointmentDetailsModal";
import PatientHistoryModal from "../../components/modals/PatientHistoryModal";

const MyAppointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPatientHistoryOpen, setIsPatientHistoryOpen] = useState(false);
  const [selectedPatientForHistory, setSelectedPatientForHistory] = useState(null);

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        if (user) {
          const appointmentsData = await getAppointmentsByDoctor(user.user_id);
          const patientsData = await getPatients();
          const today = getTodayDate();
          const todayAppointments = appointmentsData.filter(
            (apt) => apt.appointment_date.split('T')[0] === today
          );
          setAppointments(todayAppointments);
          setPatients(patientsData);
        }
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, [user]);

  const openModal = (appointment) => {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAppointment(null);
  };

  const getPatientName = (patientId) => {
    const patient = patients.find((p) => p.id === patientId);
    return patient ? patient.full_name : `Patient ${patientId}`;
  };

  const handleUpdateSuccess = async () => {
    try {
      const appointmentsData = await getAppointmentsByDoctor(user.user_id);
      const today = getTodayDate();
      const todayAppointments = appointmentsData.filter(
        (apt) => apt.appointment_date.split('T')[0] === today
      );
      setAppointments(todayAppointments);
    } catch (error) {
      console.error("Error refreshing appointments:", error);
    }
  };

  if (loading) return <div style={{ padding: '20px' }}>Loading appointments...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Today's Appointments</h2>
      {appointments.length === 0 ? (
        <p style={{ color: '#666' }}>No appointments for today</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>
                ID
              </th>
              <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>
                Patient
              </th>
              <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>
                Token
              </th>
              <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>
                Date
              </th>
              <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>
                Status
              </th>
              <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr
                key={appointment.id}
                style={{
                  borderBottom: '1px solid #ddd',
                }}
              >
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{appointment.id}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  <span
                    onClick={() => {
                      setSelectedPatientForHistory({
                        id: appointment.patient_id,
                        name: getPatientName(appointment.patient_id),
                      });
                      setIsPatientHistoryOpen(true);
                    }}
                    style={{
                      cursor: "pointer",
                      textDecoration: "underline",
                      color: "#2196F3",
                      transition: "color 0.2s",
                      display: "inline-block",
                      pointerEvents: "auto",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#1565C0";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "#2196F3";
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    {getPatientName(appointment.patient_id)}
                  </span>
                </td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  {appointment.token_number || 'N/A'}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  {new Date(appointment.appointment_date).toLocaleDateString()}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      backgroundColor:
                        appointment.status === 'COMPLETED'
                          ? '#d4edda'
                          : appointment.status === 'CANCELLED'
                          ? '#f8d7da'
                          : '#cfe2ff',
                      color:
                        appointment.status === 'COMPLETED'
                          ? '#155724'
                          : appointment.status === 'CANCELLED'
                          ? '#721c24'
                          : '#084298',
                    }}
                  >
                    {(appointment.status || 'BOOKED')}
                  </span>
                </td>
                <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center' }}>
                  <button
                    onClick={() => openModal(appointment)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#6610f2',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: 'bold',
                    }}
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <AppointmentDetailsModal
        appointment={selectedAppointment}
        isOpen={isModalOpen}
        onClose={closeModal}
        onUpdate={handleUpdateSuccess}
        patientName={selectedAppointment ? getPatientName(selectedAppointment.patient_id) : ''}
      />

      {selectedPatientForHistory && (
        <PatientHistoryModal
          isOpen={isPatientHistoryOpen}
          onClose={() => {
            setIsPatientHistoryOpen(false);
            setSelectedPatientForHistory(null);
          }}
          patientId={selectedPatientForHistory.id}
          patientName={selectedPatientForHistory.name}
        />
      )}
    </div>
  );
};

export default MyAppointments;
