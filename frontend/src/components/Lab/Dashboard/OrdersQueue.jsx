import { useLabContext } from "../../../context/LabContext";
import { useNavigate } from "react-router-dom";








const StatusBadge = ({ status }) => {

  const styles = {
    ordered:          "bg-blue-100 text-blue-700",
    sample_collected: "bg-yellow-100 text-yellow-700",
    processing:       "bg-orange-100 text-orange-700",
    report_ready:     "bg-green-100 text-green-700",
    cancelled:        "bg-red-100 text-red-700",
    rejected:         "bg-red-100 text-red-700",
  };

  const labels = {
    ordered:          "Ordered",
    sample_collected: "Sample Collected",
    processing:       "Processing",
    report_ready:     "Report Ready",
    cancelled:        "Cancelled",
    rejected:         "Rejected",
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-bold ${styles[status] || "bg-gray-100 text-gray-600"}`}>
      {labels[status] || status}
    </span>
  );

};

const OrdersQueue = () => {

  const navigate                       = useNavigate();
  const { orders, updateOrderStatus }  = useLabContext();

  
  
  const activeOrders = orders
    .filter(o => ["ordered", "sample_collected", "processing"].includes(o.status))
    .slice(0, 8); 

  
  const handleStatusUpdate = async (orderId, newStatus) => {
    const result = await updateOrderStatus(orderId, newStatus);
    if (!result.success) {
      alert(result.message);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">

      {}
      <div className="flex items-center justify-between mb-5">

        <h2 className="text-lg font-bold text-gray-700 flex items-center gap-2">
          <span className="w-2 h-6 bg-primary rounded-full inline-block"></span>
          Pending Orders
        </h2>

        <button
          onClick={() => navigate("/lab/orders")}
          className="text-sm text-primary font-semibold hover:underline"
        >
          View All →
        </button>

      </div>

      {}
      {activeOrders.length === 0 ? (

        
        <div className="text-center py-12">
          <span className="material-symbols-outlined text-5xl text-gray-300">
            inbox
          </span>
          <p className="text-gray-400 mt-2 font-medium">
            No pending orders today
          </p>
        </div>

      ) : (

        <div className="space-y-3">

          {activeOrders.map((order) => (

            <div
              key={order._id}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-primary/2 transition"
            >

              {}
              <div className={`
                w-1.5 h-12 rounded-full shrink-0
                ${order.priority === "urgent" ? "bg-red-500" : "bg-blue-300"}
              `} />

              {}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-700 text-sm truncate">
                  {order.testId?.testName || "Lab Test"}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  Patient: {order.patientUHID}
                </p>
                <p className="text-xs text-gray-400">
                  {order.collectionType === "home" ? "🏠 Home Collection" : "🏥 Walk-in"}
                  {" · "}
                  {order.scheduledDate}
                </p>
              </div>

              {}
              <StatusBadge status={order.status} />

              {}
              {order.priority === "urgent" && (
                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                  URGENT
                </span>
              )}

              {}
              <div className="flex gap-2 shrink-0">

                {}
                {order.status === "ordered" && (
                  <button
                    onClick={() => handleStatusUpdate(order._id, "sample_collected")}
                    className="px-3 py-1.5 bg-yellow-500 text-white text-xs font-bold rounded-lg hover:bg-yellow-600 transition"
                  >
                    Collect
                  </button>
                )}

                {}
                {order.status === "sample_collected" && (
                  <button
                    onClick={() => handleStatusUpdate(order._id, "processing")}
                    className="px-3 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition"
                  >
                    Process
                  </button>
                )}

                {}
                {order.status === "processing" && (
                  <button
                    onClick={() => navigate(`/lab/reports/${order._id}`)}
                    className="px-3 py-1.5 bg-green-500 text-white text-xs font-bold rounded-lg hover:bg-green-600 transition"
                  >
                    Upload
                  </button>
                )}

                {}
                <button
                  onClick={() => navigate(`/lab/orders/${order._id}`)}
                  className="px-3 py-1.5 border border-gray-200 text-gray-500 text-xs font-bold rounded-lg hover:bg-gray-50 transition"
                >
                  View
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );

};

export default OrdersQueue;
