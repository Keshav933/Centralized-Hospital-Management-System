import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";







const LoginComm = ({ role }) => {

  const navigate              = useNavigate();
  const { login, loading, error, setError } = useAuth();

  const [phone,    setPhone]    = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    setError("");

    // Simple validation
    if (!phone || !password) {
      setError("Please enter phone number and password");
      return;
    }

    if (phone.length !== 10) {
      setError("Please enter a valid 10 digit phone number");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!role) {
      setError("Please select a role first");
      return;
    }

    
    const result = await login(role, phone, password);

    if (result?.success) {

      
      const dashboards = {
        lab_admin:             "/lab/dashboard",
        lab_technician:        "/lab/dashboard",
        patient:               "/patient/dashboard",
        doctor:                "/doctor/dashboard",
        hospital_admin:        "/hospital/dashboard",
        hospital_receptionist: "/hospital/dashboard",
        hospital_billing:      "/hospital/dashboard",
        hospital_lab_tech:     "/hospital/dashboard",
        hospital_pharmacist:   "/hospital/dashboard",
      };

      const path = dashboards[result.role] || "/";
      navigate(path);

    }

  };

  return (
    <div className="space-y-5">

      {}
      {error && (
        <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
          ⚠️ {error}
        </div>
      )}

      {}
      <div className="space-y-2">
        <label className="text-md font-semibold ml-1">Phone Number</label>
        <div className="flex gap-2">
          <span className="border rounded-xl px-4 py-3 bg-gray-100 font-semibold text-gray-600">
            +91
          </span>
          <input
            type="tel"
            placeholder="Enter 10 digit number"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/\D/g, ""))}
            maxLength={10}
            className="w-full border rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {}
      <div className="space-y-2">
        <label className="text-md font-semibold ml-1">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border rounded-xl px-4 py-3 outline-none focus:border-blue-500"
        />
      </div>

      {}
      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold disabled:opacity-50 transition"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      {}
      <p className="text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <span
          onClick={() => navigate(`/regisformtemp/${role}`)}
          className="text-blue-600 font-semibold cursor-pointer hover:underline"
        >
          Register here
        </span>
      </p>

    </div>
  );

};

export default LoginComm;
