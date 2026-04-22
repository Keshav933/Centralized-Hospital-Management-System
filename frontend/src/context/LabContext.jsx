import { createContext, useContext, useState } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const LabContext = createContext();
const API = "http://localhost:5000/api";

export const LabProvider = ({ children }) => {
  const { getAuthHeaders } = useAuth();

  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalToday: 0,
    pending: 0,
    processing: 0,
    completed: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all orders — optional filter by status or date
  const fetchOrders = async (status = "", date = "") => {
    setLoading(true);
    setError("");
    try {
      let query = "";
      if (status) query += "?status=" + status;
      if (date) query += (query ? "&" : "?") + "date=" + date;

      const res = await axios.get(
        API + "/lab/orders" + query,
        getAuthHeaders(),
      );
      if (res.data.success) setOrders(res.data.orders);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders");
    }
    setLoading(false);
  };

  
  const fetchStats = async () => {
    try {
      const res = await axios.get(API + "/lab/orders/stats", getAuthHeaders());
      if (res.data.success) setStats(res.data.stats);
    } catch (err) {
      console.log("Fetch stats error:", err.message);
    }
  };

  
  const updateOrderStatus = async (orderId, status, note = "") => {
    try {
      const res = await axios.put(
        API + "/lab/orders/" + orderId + "/status",
        { status, note },
        getAuthHeaders(),
      );
      if (res.data.success) {
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? { ...o, status } : o)),
        );
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update",
      };
    }
  };

  
  const cancelOrder = async (orderId, reason) => {
    try {
      const res = await axios.put(
        API + "/lab/orders/" + orderId + "/cancel",
        { reason },
        getAuthHeaders(),
      );
      if (res.data.success) {
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: "cancelled" } : o,
          ),
        );
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to cancel",
      };
    }
  };

  const value = {
    orders,
    stats,
    loading,
    error,
    fetchOrders,
    fetchStats,
    updateOrderStatus,
    cancelOrder,
    setError,
  };

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
};

export const useLabContext = () => useContext(LabContext);
