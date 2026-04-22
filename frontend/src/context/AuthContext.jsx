import { createContext, useContext, useState } from "react";
import axios from "axios";










const AuthContext = createContext();


const API = "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {

  
  const [user,    setUser]    = useState(null);

  
  const [profile, setProfile] = useState(null);

  
  const [token,   setToken]   = useState(null);

  
  const [loading, setLoading] = useState(false);

  
  const [error,   setError]   = useState("");

  // Success message
  const [success, setSuccess] = useState("");

  // ── FUNCTION: Register ─────────────────────────────────────
  // role = "lab" | "patient" | "doctor" | "hospital"
  
  const register = async (role, data) => {

    setLoading(true);
    setError("");
    setSuccess("");

    // Pick correct backend URL based on role
    const urls = {
      lab:      `${API}/lab/register`,
      patient:  `${API}/patient/register`,
      doctor:   `${API}/doctor/register`,
      hospital: `${API}/hospital/register`,
    };

    const url = urls[role];

    if (!url) {
      setError("Invalid role selected");
      setLoading(false);
      return { success: false };
    }

    try {

      const response = await axios.post(url, data);

      if (response.data.success) {
        setSuccess(response.data.message);
        setLoading(false);
        return { success: true, data: response.data };
      }

    } catch (err) {

      const message = err.response?.data?.message || "Registration failed. Please try again.";
      setError(message);
      setLoading(false);
      return { success: false };

    }

  };

  
  
  
  const login = async (role, phone, password) => {

    setLoading(true);
    setError("");
    setSuccess("");

    // Pick correct backend URL
    const urls = {
      lab:      `${API}/lab/login`,
      patient:  `${API}/patient/login`,
      doctor:   `${API}/doctor/login`,
      hospital: `${API}/hospital/login`,
    };

    const url = urls[role];

    if (!url) {
      setError("Invalid role selected");
      setLoading(false);
      return { success: false };
    }

    try {

      const response = await axios.post(url, { phone, password });

      if (response.data.success) {

        
        setToken(response.data.token);
        setUser(response.data.user);
        setProfile(response.data.profile);

        setLoading(false);
        return {
          success: true,
          role:    response.data.user.role,
        };

      }

    } catch (err) {

      const message = err.response?.data?.message || "Login failed. Please try again.";
      setError(message);
      setLoading(false);
      return { success: false };

    }

  };

  
  const logout = () => {
    setUser(null);
    setProfile(null);
    setToken(null);
    setError("");
    setSuccess("");
  };

  
  
  
  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  
  const isLoggedIn = !!token;

  
  const value = {
    user,
    profile,
    token,
    loading,
    error,
    success,
    isLoggedIn,
    register,
    login,
    logout,
    getAuthHeaders,
    setError,
    setSuccess,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );

};



export const useAuth = () => {
  return useContext(AuthContext);
};
