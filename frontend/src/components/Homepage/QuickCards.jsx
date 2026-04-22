const QuickCards = () => {
  const cards = [
    {
      title: "Appointment",
      desc: "Schedule your visit with our specialists in under 2 minutes with real-time slot availability.",
      icon: "calendar_add_on",
      color: "text-primary",
      bg: "bg-primary-container/20",
      action: "Book Now"
    },
    {
      title: "Services",
      desc: "Explore our 40+ specialized departments ranging from Cardiology to advanced Neuro-Surgeries.",
      icon: "medical_services",
      color: "text-secondary",
      bg: "bg-secondary-container/20",
      action: "View List"
    },
    {
      title: "Reports",
      desc: "Access your lab results and medical history securely from anywhere in the world.",
      icon: "assignment",
      color: "text-tertiary",
      bg: "bg-tertiary-container/20",
      action: "Download"
    }
  ];

  return (
    <div className="  grid md:grid-cols-3 gap-8 mt-20 relative z-20 max-w-7xl mx-auto px-8">
      {cards.map((card, index) => (
        <div key={index} className="shadow-[1px_3px_20px_0px_#a0aec0] glass-panel p-8 rounded-[2rem] hover:translate-y-[-8px] transition-all duration-300 group cursor-pointer">
          
          <div className={`w-16 h-16 rounded-2xl ${card.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            <span className={`material-symbols-outlined text-4xl ${card.color}`} style={{ fontVariationSettings: "'FILL' 1, 'wght' 600" }}>
              {card.icon}
            </span>
          </div>

          <h3 className="text-2xl font-bold font-headline mb-3 text-teal-900">
            {card.title}
          </h3>

          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            {card.desc}
          </p>

          <div className={`flex items-center ${card.color} font-bold gap-2 group-hover:gap-4 transition-all`}>
            {card.action}
            <span className="material-symbols-outlined">chevron_right</span>
          </div>

        </div>
      ))}
    </div>
  );
};

export default QuickCards;