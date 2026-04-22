import { useLabContext } from "../../../context/LabContext";







const StatsRow = () => {

  
  const { stats } = useLabContext();

  const cards = [
    {
      label: "Total Today",
      value: stats.totalToday,
      icon:  "science",
      color: "bg-blue-50",
      iconColor: "text-blue-600",
      valueColor: "text-blue-700",
      border: "border-l-4 border-blue-500",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon:  "pending",
      color: "bg-yellow-50",
      iconColor: "text-yellow-600",
      valueColor: "text-yellow-700",
      border: "border-l-4 border-yellow-500",
    },
    {
      label: "Processing",
      value: stats.processing,
      icon:  "autorenew",
      color: "bg-orange-50",
      iconColor: "text-orange-600",
      valueColor: "text-orange-700",
      border: "border-l-4 border-orange-500",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon:  "task_alt",
      color: "bg-green-50",
      iconColor: "text-green-600",
      valueColor: "text-green-700",
      border: "border-l-4 border-green-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

      {cards.map((card, i) => (
        <div
          key={i}
          className={`
            ${card.color} ${card.border}
            rounded-xl p-5 shadow-sm
            flex items-center gap-4
          `}
        >

          {}
          <div className={`
            w-12 h-12 rounded-xl bg-white
            flex items-center justify-center
            shadow-sm shrink-0
          `}>
            <span className={`material-symbols-outlined text-2xl ${card.iconColor}`}>
              {card.icon}
            </span>
          </div>

          {}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {card.label}
            </p>
            <p className={`text-3xl font-black ${card.valueColor}`}>
              {card.value}
            </p>
          </div>

        </div>
      ))}

    </div>
  );

};

export default StatsRow;
