import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import { useLabContext } from "../../../context/LabContext";
import StatusBadge from "./StatusBadge";







const OrderDetail = () => {

  const { id }             = useParams();
  const navigate           = useNavigate();
  const { getAuthHeaders } = useAuth();
  const { updateOrderStatus, cancelOrder } = useLabContext();

  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  // Cancel dialog
  const [showCancel,    setShowCancel]    = useState(false);
  const [cancelReason,  setCancelReason]  = useState("");

  // Load order on page open
  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "http:
        getAuthHeaders()
      );
      if (res.data.success) {
        setOrder(res.data.order);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load order");
    }
    setLoading(false);
  };

  
  const handleStatusUpdate = async (newStatus) => {
    const result = await updateOrderStatus(id, newStatus);
    if (result?.success) {
      loadOrder(); 
    } else {
      alert(result?.message || "Failed to update status");
    }
  };

  
  const handleCancel = async () => {
    const result = await cancelOrder(id, cancelReason);
    if (result?.success) {
      setShowCancel(false);
      loadOrder();
    } else {
      alert(result?.message || "Failed to cancel");
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="text-center">
          <span className="material-symbols-outlined text-5xl text-gray-300 animate-spin block">
            autorenew
          </span>
          <p className="text-gray-400 mt-3">Loading order...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl">
          ⚠️ {error}
        </div>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="p-6 space-y-6">

      {}
      <div className="flex items-center gap-4">

        {}
        <button
          onClick={() => navigate("/lab/orders")}
          className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
        >
          <span className="material-symbols-outlined text-gray-500">arrow_back</span>
        </button>

        <div className="flex-1">
          <h1 className="text-2xl font-extrabold text-gray-800">
            Order Detail
          </h1>
          <p className="text-gray-400 text-sm">
            {order.orderId || order._id}
          </p>
        </div>

        {}
        <StatusBadge status={order.status} />

        {}
        {order.priority === "urgent" && (
          <span className="px-3 py-1.5 bg-red-100 text-red-600 text-sm font-bold rounded-full">
            URGENT
          </span>
        )}

      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {}
        <div className="lg:col-span-2 space-y-5">

          {}
          <div className="bg-white rounded-2xl shadow-sm p-5">

            <h2 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">science</span>
              Test Information
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <InfoRow label="Test Name"      value={order.testId?.testName || "—"} />
              <InfoRow label="Category"       value={order.testId?.category || "—"} />
              <InfoRow label="Sample Type"    value={order.testId?.sampleType || "—"} />
              <InfoRow label="Fasting Needed" value={order.testId?.fastingRequired ? "Yes" : "No"} />
              <InfoRow label="Collection"     value={order.collectionType === "home" ? "Home Collection" : "Walk-in"} />
              <InfoRow label="Scheduled Date" value={order.scheduledDate} />
              <InfoRow label="Scheduled Time" value={order.scheduledTime} />
              {order.homeAddress && (
                <InfoRow label="Home Address" value={order.homeAddress} fullWidth />
              )}
            </div>

          </div>

          {}
          <div className="bg-white rounded-2xl shadow-sm p-5">

            <h2 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">person</span>
              Patient Information
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <InfoRow label="Patient UHID" value={order.patientUHID} />
              <InfoRow label="Name"         value={order.patientId?.name || "—"} />
              <InfoRow label="Phone"        value={order.patientId?.phone || "—"} />
            </div>

          </div>

          {}
          <div className="bg-white rounded-2xl shadow-sm p-5">

            <h2 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">history</span>
              Status History
            </h2>

            {order.statusHistory?.length === 0 ? (
              <p className="text-gray-400 text-sm">No status changes yet</p>
            ) : (
              <div className="space-y-3">
                {order.statusHistory?.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    {}
                    <div className="w-2 h-2 bg-primary rounded-full mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-gray-700">
                        <StatusBadge status={item.status} />
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(item.changedAt).toLocaleString()}
                        {item.note && " — " + item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

        {}
        <div className="space-y-5">

          {}
          <div className="bg-white rounded-2xl shadow-sm p-5">

            <h2 className="font-bold text-gray-700 mb-4">
              Quick Actions
            </h2>

            <div className="space-y-3">

              {order.status === "ordered" && (
                <button
                  onClick={() => handleStatusUpdate("sample_collected")}
                  className="w-full py-3 bg-yellow-500 text-white font-bold rounded-xl hover:bg-yellow-600 transition"
                >
                  Mark Sample Collected
                </button>
              )}

              {order.status === "sample_collected" && (
                <button
                  onClick={() => handleStatusUpdate("processing")}
                  className="w-full py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition"
                >
                  Start Processing
                </button>
              )}

              {order.status === "processing" && (
                <button
                  onClick={() => navigate("/lab/reports/" + order._id)}
                  className="w-full py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition"
                >
                  Upload Report
                </button>
              )}

              {order.status === "ordered" && (
                <button
                  onClick={() => setShowCancel(true)}
                  className="w-full py-3 border border-red-300 text-red-500 font-bold rounded-xl hover:bg-red-50 transition"
                >
                  Cancel Order
                </button>
              )}

              {["report_ready", "viewed", "cancelled", "rejected"].includes(order.status) && (
                <p className="text-center text-sm text-gray-400 py-3">
                  No actions available
                </p>
              )}

            </div>

          </div>

          {}
          <div className="bg-white rounded-2xl shadow-sm p-5">

            <h2 className="font-bold text-gray-700 mb-4">
              Payment
            </h2>

            <div className="space-y-3">
              <InfoRow label="Amount"         value={"₹" + order.amount} />
              <InfoRow label="Payment Status" value={order.paymentStatus} />
              {order.paymentId && (
                <InfoRow label="Payment ID" value={order.paymentId} />
              )}
            </div>

          </div>

        </div>

      </div>

      {}
      {showCancel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">

            <h3 className="text-lg font-bold text-gray-800 mb-2">Cancel Order</h3>
            <p className="text-sm text-gray-500 mb-4">
              Are you sure? This cannot be undone.
            </p>

            <textarea
              placeholder="Reason (optional)"
              value={cancelReason}
              onChange={e => setCancelReason(e.target.value)}
              rows={3}
              className="w-full border rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition"
              >
                Cancel Order
              </button>
              <button
                onClick={() => setShowCancel(false)}
                className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
              >
                Go Back
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );

};


const InfoRow = ({ label, value, fullWidth }) => (
  <div className={fullWidth ? "col-span-2" : ""}>
    <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
    <p className="text-sm font-semibold text-gray-700">{value || "—"}</p>
  </div>
);

export default OrderDetail;
