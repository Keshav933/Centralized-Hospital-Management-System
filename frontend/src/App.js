import { BrowserRouter, Routes, Route } from "react-router-dom";


import { AuthProvider } from "./context/AuthContext";
import { LabProvider } from "./context/LabContext";


import ProtectedRoute from "./components/ProtectedRoute";


import Home from "./components/Homepage/Home";
import DoctorsPage from "./components/Doctors/DoctorsPage";
import RootLayout from "./components/RootLayout";
import QueuePage from "./components/QueueDashboard/QueuePage";
import DoctorProfilePage from "./components/DoctorProfilePage/DoctorProfilePage";


import RegistrationFormTemplate from "./components/Registrations/RegistrationFormTemplate";
import PatientForm from "./components/Registrations/PatientForm";
import HospitalForm from "./components/Registrations/HospitalForm";
import LabForm from "./components/Registrations/LabForm";
import DoctorForm from "./components/Registrations/DoctorForm";


import LoginFormTamplate from "./components/Login/LoginFormTamplate";


import LabLayout from "./components/Lab/LabLayout";
import LabDashboard from "./components/Lab/Dashboard/LabDashboard";
import TestOrders from "./components/Lab/Orders/TestOrders";
import OrderDetail from "./components/Lab/Orders/OrderDetail";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LabProvider>
          <Routes>
            {}
            <Route element={<RootLayout />}>
              <Route index element={<Home />} />
              <Route path="/doctors" element={<DoctorsPage />} />
              <Route path="/dashboard" element={<QueuePage />} />
              <Route path="/doctorprofile" element={<DoctorProfilePage />} />
            </Route>

            {}
            <Route path="/regisformtemp" element={<RegistrationFormTemplate />}>
              <Route path="patient" element={<PatientForm />} />
              <Route path="hospital" element={<HospitalForm />} />
              <Route path="lab" element={<LabForm />} />
              <Route path="doctor" element={<DoctorForm />} />
            </Route>

            {}
            <Route
              path="/login/:logincategory"
              element={<LoginFormTamplate />}
            />

            {}
            <Route
              path="/lab"
              element={
                <ProtectedRoute allowedRoles={["lab_admin", "lab_technician"]}>
                  <LabLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<LabDashboard />} />
              <Route path="orders" element={<TestOrders />} />
              <Route path="orders/:id" element={<OrderDetail />} />
              {}
            </Route>
          </Routes>
        </LabProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
