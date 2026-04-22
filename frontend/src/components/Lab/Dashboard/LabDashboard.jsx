import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLabContext } from "../../../context/LabContext";
import StatsRow from "./StatsRow";
import OrdersQueue from "./OrdersQueue";
import SampleTracker from "./SampleTracker";













const LabDashboard = () => {
  const navigate = useNavigate();
  const { labProfile, fetchStats, stats } = useLabContext();

  
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      navigate("/login/lab");
      return;
    }

    if (role !== "lab_admin" && role !== "lab_technician") {
      navigate("/login/lab");
      return;
    }

    
    fetchStats();
  }, []);

  return (
    <div className="p-6 space-y-6">
      {}
      <div className="flex items-start justify-between">
        {}
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800">
            Good {getGreeting()} 
          </h1>
          <p className="text-gray-400 mt-1 font-medium">
            Here's what's happening at{" "}
            <span className="text-primary font-bold">
              {labProfile?.labName || "your lab"}
            </span>{" "}
            today
          </p>
        </div>

        {}
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/lab/orders")}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary/90 transition shadow-md"
          >
            <span className="material-symbols-outlined text-lg">
              assignment
            </span>
            View Orders
          </button>

          <button
            onClick={() => fetchStats()}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl font-semibold text-sm hover:bg-gray-50 transition"
          >
            <span className="material-symbols-outlined text-lg">refresh</span>
            Refresh
          </button>
        </div>
      </div>

      {}
      <StatsRow />

      {}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {}
        <OrdersQueue />

        {}
        <OverdueAlerts />
      </div>

      {}
      <SampleTracker />
    </div>
  );
};


const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  return "Evening";
};



const OverdueAlerts = () => {
  const { orders } = useLabContext();
  const navigate = useNavigate();

  
  
  const today = new Date().toISOString().split("T")[0];
  const overdueOrders = orders.filter(
    (o) => o.status === "processing" && o.scheduledDate < today,
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      {}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2 h-6 bg-red-500 rounded-full inline-block"></span>
        <h2 className="text-lg font-bold text-gray-700">Overdue Reports</h2>
        {overdueOrders.length > 0 && (
          <span className="ml-1 px-2 py-0.5 bg-red-100 text-red-600 text-xs font-black rounded-full">
            {overdueOrders.length}
          </span>
        )}
      </div>

      {overdueOrders.length === 0 ? (
        
        <div className="text-center py-12">
          <span className="material-symbols-outlined text-5xl text-green-300">
            check_circle
          </span>
          <p className="text-gray-400 mt-2 font-medium">No overdue reports!</p>
          <p className="text-xs text-gray-300">All reports are on time</p>
        </div>
      ) : (
        <div className="space-y-3">
          {overdueOrders.map((order) => (
            <div
              key={order._id}
              className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-100"
            >
              <span className="material-symbols-outlined text-red-500 text-xl">
                warning
              </span>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-red-700 truncate">
                  {order.testId?.testName || "Lab Test"}
                </p>
                <p className="text-xs text-red-400">
                  Due: {order.scheduledDate} · {order.patientUHID}
                </p>
              </div>

              <button
                onClick={() => navigate(`/lab/reports/${order._id}`)}
                className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-600 transition shrink-0"
              >
                Upload Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LabDashboard;
