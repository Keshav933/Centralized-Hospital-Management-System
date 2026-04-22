const MedicalEcosystem = () => {
  const data = [
    {
      title: "For Patients",
      icon: "person_search",
      points: [
        "Instant booking & rescheduling.",
        "Universal health records access.",
        "Direct tele-consultation channels.",
      ],
    },
    {
      title: "For Hospitals",
      icon: "domain",
      points: [
        "Advanced OPD queue management.",
        "Real-time inventory tracking.",
        "Automated insurance claims.",
      ],
    },
    {
      title: "For Doctors",
      icon: "stethoscope",
      points: [
        "AI-driven patient diagnostics.",
        "E-prescription generation tools.",
        "Integrated schedule automation.",
      ],
    },
  ];

  return (
    <section className="py-16 medical-grid ethereal-gradient relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">

        {}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold font-headline tracking-tighter text-gradient mb-3">
            Tailored for the Medical Ecosystem
          </h2>
          <p className="text-on-surface-variant/80 text-sm leading-relaxed">
            Unified workflow architecture ensuring frictionless healthcare delivery.
          </p>
        </div>

        {}
        <div className="grid md:grid-cols-3 gap-6">

          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/60 shadow-[0px_0px_6px_3px_#48bb78] hover:shadow-[0px_0px_6px_3px_#4fd1c5] transition-all duration-500 group flex flex-col"
            >

              {}
              <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 border border-primary/10 group-hover:bg-primary/10 transition-colors">
                <span
                  className="material-symbols-outlined text-primary text-2xl"
                  style={{ fontVariationSettings: "'wght' 300" }}
                >
                  {item.icon}
                </span>
              </div>

              {}
              <h4 className="text-xl font-bold font-headline mb-6 text-on-surface">
                {item.title}
              </h4>

              {}
              <ul className="space-y-4 flex-grow">
                {item.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-lg mt-0.5"
                      style={{ fontVariationSettings: "'opsz' 20" }}
                    >
                      radio_button_checked
                    </span>
                    <p className="text-xs font-medium text-on-surface-variant">
                      {point}
                    </p>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default MedicalEcosystem;