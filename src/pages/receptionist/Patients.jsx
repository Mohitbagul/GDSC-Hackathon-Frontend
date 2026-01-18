import PatientForm from "../../components/forms/PatientForm";
import PatientTable from "../../components/tables/PatientTable";

const Patients = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Patients</h2>
      <PatientForm />
      <PatientTable />
    </div>
  );
};

export default Patients;
