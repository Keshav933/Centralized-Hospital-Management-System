import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLabContext } from "../../../context/LabContext";
import StatusBadge from "./StatusBadge";








const TestOrders = () => {

  const navigate = useNavigate();
  const { orders, loading, error, fetchOrders, updateOrderStatus, cancelOrder } = useLabContext();

  
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter,   setDateFilter]   = useState("");
  const [searchText,   setSearchText]   = useState("");

  // ── Cancel Dialog State ────────────────────────────────────
  const [cancelDialog, setCancelDialog]   = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelReason,  setCancelReason]  = useState("");

  // ── Load orders when page opens ────────────────────────────
  useEffect(() => {
    fetchOrders(statusFilter, dateFilter);
  }, [statusFilter, dateFilter]);

  // ── Filter orders by search text ──────────────────────────
  const filteredOrders = orders.filter(order => {
    if (!searchText) return true;
    const text = searchText.toLowerCase();
    return (
      order.patientUHID?.toLowerCase().includes(text) ||
      order.testId?.testName?.toLowerCase().includes(text) ||
      order.orderId?.toLowerCase().includes(text)
    );
  });

  // ── Handle status update ──────────────────────────────────
  const handleStatusUpdate = async (orderId, newStatus) => {
    const result = await updateOrderStatus(orderId, newStatus);
    if (!result?.success) {
      alert(result?.message || "Failed to update status");
    }
  };

  
  const handleCancelConfirm = async () => {
    if (!selectedOrder) return;

    const result = await cancelOrder(selectedOrder._id, cancelReason);

    if (result?.success) {
      setCancelDialog(false);
      setSelectedOrder(null);
      setCancelReason("");
    } else {
      alert(result?.message || "Failed to cancel order");
    }
  };

  
  const tabs = [
    { label: "All",              value: ""                },
    { label: "Ordered",          value: "ordered"         },
    { label: "Sample Collected", value: "sample_collected"},
    { label: "Processing",       value: "processing"      },
    { label: "Report Ready",     value: "report_ready"    },
    { label: "Cancelled",        value: "cancelled"       },
  ];

  return (
    <div className="p-6 space-y-6">

      {}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-extrabold text-gray-800">
            Test Orders
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {filteredOrders.length} orders found
          </p>
        </div>

        {}
        <button
          onClick={() => fetchOrders(statusFilter, dateFilter)}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 font-semibold text-sm hover:bg-gray-50 transition"
        >
          <span className="material-symbols-outlined text-lg">refresh</span>
          Refresh
        </button>

      </div>

      {}
      <div className="bg-white rounded-2xl shadow-sm p-4 space-y-4">

        {}
        <div className="flex gap-2 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`
                px-4 py-2 rounded-xl text-sm font-semibold transition
                ${statusFilter === tab.value
                  ? "bg-primary text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {}
        <div className="flex gap-3 flex-wrap">

          {}
          <div className="flex items-center gap-2 flex-1 min-w-48 border rounded-xl px-3 py-2.5 bg-gray-50">
            <span className="material-symbols-outlined text-gray-400 text-lg">search</span>
            <input
              type="text"
              placeholder="Search by UHID, test name, order ID..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="bg-transparent outline-none text-sm flex-1 text-gray-700"
            />
          </div>

          {}
          <input
            type="date"
            value={dateFilter}
            onChange={e => setDateFilter(e.target.value)}
            className="border rounded-xl px-3 py-2.5 text-sm outline-none focus:border-primary bg-gray-50"
          />

          {}
          {(statusFilter || dateFilter || searchText) && (
            <button
              onClick={() => {
                setStatusFilter("");
                setDateFilter("");
                setSearchText("");
              }}
              className="px-4 py-2.5 text-sm font-semibold text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition"
            >
              Clear Filters
            </button>
          )}

        </div>

      </div>

      {}
      {error && (
        <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
          ⚠️ {error}
        </div>
      )}

      {}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

        {loading ? (

          
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-5xl text-gray-300 animate-spin">
              autorenew
            </span>
            <p className="text-gray-400 mt-3">Loading orders...</p>
          </div>

        ) : filteredOrders.length === 0 ? (

          
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-5xl text-gray-300">
              inbox
            </span>
            <p className="text-gray-400 mt-3 font-medium">No orders found</p>
            <p className="text-gray-300 text-sm">Try changing the filters</p>
          </div>

        ) : (

          
          <div className="divide-y divide-gray-100">

            {}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <div className="col-span-3">Patient / Test</div>
              <div className="col-span-2">Order ID</div>
              <div className="col-span-2">Schedule</div>
              <div className="col-span-1">Priority</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Actions</div>
            </div>

            {}
            {filteredOrders.map(order => (
              <div
                key={order._id}
                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50 transition"
              >

                {}
                <div className="col-span-3">
                  <p className="font-bold text-gray-700 text-sm truncate">
                    {order.testId?.testName || "Lab Test"}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    UHID: {order.patientUHID}
                  </p>
                  <p className="text-xs text-gray-400">
                    {order.collectionType === "home" ? "🏠 Home" : "🏥 Walk-in"}
                  </p>
                </div>

                {}
                <div className="col-span-2">
                  <p className="text-xs font-mono text-gray-500">
                    {order.orderId || order._id.slice(-8).toUpperCase()}
                  </p>
                </div>

                {}
                <div className="col-span-2">
                  <p className="text-sm font-semibold text-gray-700">
                    {order.scheduledDate}
                  </p>
                  <p className="text-xs text-gray-400">
                    {order.scheduledTime}
                  </p>
                </div>

                {}
                <div className="col-span-1">
                  {order.priority === "urgent" ? (
                    <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full">
                      URGENT
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">Normal</span>
                  )}
                </div>

                {}
                <div className="col-span-2">
                  <StatusBadge status={order.status} />
                </div>

                {}
                <div className="col-span-2 flex gap-2 flex-wrap">

                  {}
                  {order.status === "ordered" && (
                    <button
                      onClick={() => handleStatusUpdate(order._id, "sample_collected")}
                      className="px-3 py-1.5 bg-yellow-500 text-white text-xs font-bold rounded-lg hover:bg-yellow-600 transition"
                    >
                      Collect
                    </button>
                  )}

                  {order.status === "sample_collected" && (
                    <button
                      onClick={() => handleStatusUpdate(order._id, "processing")}
                      className="px-3 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition"
                    >
                      Process
                    </button>
                  )}

                  {order.status === "processing" && (
                    <button
                      onClick={() => navigate("/lab/reports/" + order._id)}
                      className="px-3 py-1.5 bg-green-500 text-white text-xs font-bold rounded-lg hover:bg-green-600 transition"
                    >
                      Upload
                    </button>
                  )}

                  {}
                  <button
                    onClick={() => navigate("/lab/orders/" + order._id)}
                    className="px-3 py-1.5 border border-gray-200 text-gray-500 text-xs font-bold rounded-lg hover:bg-gray-50 transition"
                  >
                    View
                  </button>

                  {}
                  {order.status === "ordered" && (
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setCancelDialog(true);
                      }}
                      className="px-3 py-1.5 border border-red-200 text-red-500 text-xs font-bold rounded-lg hover:bg-red-50 transition"
                    >
                      Cancel
                    </button>
                  )}

                </div>

              </div>
            ))}

          </div>

        )}

      </div>

      {}
      {cancelDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">

            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Cancel Order
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              Are you sure you want to cancel this order?
              Patient: <strong>{selectedOrder?.patientUHID}</strong>
            </p>

            <textarea
              placeholder="Reason for cancellation (optional)"
              value={cancelReason}
              onChange={e => setCancelReason(e.target.value)}
              rows={3}
              className="w-full border rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={handleCancelConfirm}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition"
              >
                Yes, Cancel Order
              </button>
              <button
                onClick={() => {
                  setCancelDialog(false);
                  setSelectedOrder(null);
                  setCancelReason("");
                }}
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

export default TestOrders;
