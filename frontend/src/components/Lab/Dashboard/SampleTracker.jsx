import { useLabContext } from "../../../context/LabContext";








const KanbanColumn = ({ title, color, bgColor, icon, orders }) => {

  return (
    <div className={`${bgColor} rounded-2xl p-4 flex-1 min-w-0`}>

      {}
      <div className="flex items-center gap-2 mb-4">
        <span className={`material-symbols-outlined text-lg ${color}`}>
          {icon}
        </span>
        <p className={`font-bold text-sm ${color}`}>{title}</p>
        <span className={`ml-auto px-2 py-0.5 rounded-full text-xs font-black ${color} bg-white`}>
          {orders.length}
        </span>
      </div>

      {}
      <div className="space-y-2">

        {orders.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-xs text-gray-400">No orders</p>
          </div>
        ) : (
          orders.slice(0, 5).map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl p-3 shadow-sm border border-white/50"
            >
              {}
              <p className="text-xs font-bold text-gray-700 truncate">
                {order.testId?.testName || "Lab Test"}
              </p>

              {}
              <p className="text-xs text-gray-400 mt-1 truncate">
                {order.patientUHID}
              </p>

              {}
              <div className="flex items-center gap-1 mt-2">
                <span className="text-xs">
                  {order.collectionType === "home" ? "🏠" : "🏥"}
                </span>
                <span className="text-xs text-gray-400">
                  {order.scheduledTime}
                </span>

                {}
                {order.priority === "urgent" && (
                  <span className="ml-auto px-1.5 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">
                    !</span>
                )}
              </div>

            </div>
          ))
        )}

        {}
        {orders.length > 5 && (
          <p className="text-center text-xs text-gray-400 py-1">
            +{orders.length - 5} more
          </p>
        )}

      </div>

    </div>
  );

};

const SampleTracker = () => {

  const { orders } = useLabContext();

  
  const columns = [
    {
      title:   "Ordered",
      status:  "ordered",
      color:   "text-blue-600",
      bgColor: "bg-blue-50",
      icon:    "assignment",
    },
    {
      title:   "Sample Collected",
      status:  "sample_collected",
      color:   "text-yellow-600",
      bgColor: "bg-yellow-50",
      icon:    "colorize",
    },
    {
      title:   "Processing",
      status:  "processing",
      color:   "text-orange-600",
      bgColor: "bg-orange-50",
      icon:    "autorenew",
    },
    {
      title:   "Report Ready",
      status:  "report_ready",
      color:   "text-green-600",
      bgColor: "bg-green-50",
      icon:    "task_alt",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">

      {}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2 h-6 bg-primary rounded-full inline-block"></span>
        <h2 className="text-lg font-bold text-gray-700">
          Sample Tracker
        </h2>
        <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded-full">
          Live
        </span>
      </div>

      {}
      <div className="flex gap-3 overflow-x-auto pb-2">

        {columns.map((col) => (
          <KanbanColumn
            key={col.status}
            title={col.title}
            color={col.color}
            bgColor={col.bgColor}
            icon={col.icon}
            orders={orders.filter(o => o.status === col.status)}
          />
        ))}

      </div>

    </div>
  );

};

export default SampleTracker;
