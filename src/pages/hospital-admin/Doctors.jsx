import DoctorForm from "../../components/forms/DoctorForm";
import DoctorTable from "../../components/tables/DoctorTable";

const Doctors = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Doctors</h2>
      <DoctorForm />
      <DoctorTable />
    </div>
  );
};

export default Doctors;
