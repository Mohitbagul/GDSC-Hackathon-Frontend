import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../auth/ProtectedRoute";
import RoleGuard from "../auth/RoleGuard";
import Layout from "../components/common/Layout";

import Login from "../pages/auth/Login";
import NotFound from "../pages/NotFound";

import SystemAdminDashboard from "../pages/system-admin/Dashboard";
import CreateHospital from "../pages/system-admin/CreateHospital";
import HospitalAdminsPage from "../pages/system-admin/HospitalAdminsPage";

import HospitalAdminDashboard from "../pages/hospital-admin/Dashboard";
import Doctors from "../pages/hospital-admin/Doctors";
import Receptionists from "../pages/hospital-admin/Receptionists";
import HospitalAdminAppointments from "../pages/hospital-admin/Appointments";

import ReceptionistDashboard from "../pages/receptionist/Dashboard";
import Patients from "../pages/receptionist/Patients";
import Appointments from "../pages/receptionist/Appointments";
import AllAppointments from "../pages/receptionist/AllAppointments";

import DoctorDashboard from "../pages/doctor/Dashboard";
import MyAppointments from "../pages/doctor/MyAppointments";
import DoctorAppointments from "../pages/doctor/Appointments";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* SYSTEM ADMIN */}
      <Route
        path="/system-admin"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["SYSTEM_ADMIN"]}>
              <Layout>
                <SystemAdminDashboard />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/system-admin/create-hospital"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["SYSTEM_ADMIN"]}>
              <Layout>
                <CreateHospital />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/system-admin/hospital-admins"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["SYSTEM_ADMIN"]}>
              <Layout>
                <HospitalAdminsPage />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      {/* HOSPITAL ADMIN */}
      <Route
        path="/hospital-admin"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["HOSPITAL_ADMIN"]}>
              <Layout>
                <HospitalAdminDashboard />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital-admin/doctors"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["HOSPITAL_ADMIN"]}>
              <Layout>
                <Doctors />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital-admin/receptionists"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["HOSPITAL_ADMIN"]}>
              <Layout>
                <Receptionists />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital-admin/appointments"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["HOSPITAL_ADMIN"]}>
              <Layout>
                <HospitalAdminAppointments />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      {/* RECEPTIONIST */}
      <Route
        path="/receptionist"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["RECEPTIONIST"]}>
              <Layout>
                <ReceptionistDashboard />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/receptionist/patients"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["RECEPTIONIST"]}>
              <Layout>
                <Patients />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/receptionist/appointments"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["RECEPTIONIST"]}>
              <Layout>
                <Appointments />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/receptionist/all-appointments"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["RECEPTIONIST"]}>
              <Layout>
                <AllAppointments />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      {/* DOCTOR */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["DOCTOR"]}>
              <Layout>
                <DoctorDashboard />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/doctor/appointments"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["DOCTOR"]}>
              <Layout>
                <MyAppointments />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/doctor/all-appointments"
        element={
          <ProtectedRoute>
            <RoleGuard roles={["DOCTOR"]}>
              <Layout>
                <DoctorAppointments />
              </Layout>
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
