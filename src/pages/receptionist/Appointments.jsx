import AppointmentForm from "../../components/forms/AppointmentForm";
import AppointmentTable from "../../components/tables/AppointmentTable";

const Appointments = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Appointments</h2>
      <AppointmentForm />
      {/* <AppointmentTable /> */}
    </div>
  );
};

export default Appointments;
