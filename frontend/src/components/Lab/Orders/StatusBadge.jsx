





const StatusBadge = ({ status }) => {

  const config = {
    ordered:          { color: "bg-blue-100 text-blue-700",   label: "Ordered"          },
    sample_collected: { color: "bg-yellow-100 text-yellow-700", label: "Sample Collected" },
    processing:       { color: "bg-orange-100 text-orange-700", label: "Processing"       },
    report_ready:     { color: "bg-green-100 text-green-700",  label: "Report Ready"     },
    viewed:           { color: "bg-gray-100 text-gray-600",    label: "Viewed"           },
    cancelled:        { color: "bg-red-100 text-red-700",      label: "Cancelled"        },
    rejected:         { color: "bg-red-100 text-red-700",      label: "Rejected"         },
  };

  const { color, label } = config[status] || { color: "bg-gray-100 text-gray-500", label: status };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${color}`}>
      {label}
    </span>
  );

};

export default StatusBadge;
