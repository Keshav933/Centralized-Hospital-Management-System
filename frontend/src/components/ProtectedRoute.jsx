import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

















const ProtectedRoute = ({ children, allowedRoles }) => {

  const { isLoggedIn, user } = useAuth();

  
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {

    
    const dashboards = {
      lab_admin:              "/lab/dashboard",
      lab_technician:         "/lab/dashboard",
      patient:                "/patient/dashboard",
      doctor:                 "/doctor/dashboard",
      hospital_admin:         "/hospital/dashboard",
      hospital_receptionist:  "/hospital/dashboard",
      hospital_billing:       "/hospital/dashboard",
      hospital_lab_tech:      "/hospital/dashboard",
      hospital_pharmacist:    "/hospital/dashboard",
      superadmin:             "/admin/dashboard",
    };

    const redirectTo = dashboards[user?.role] || "/";
    return <Navigate to={redirectTo} replace />;

  }

  
  return children;

};

export default ProtectedRoute;
