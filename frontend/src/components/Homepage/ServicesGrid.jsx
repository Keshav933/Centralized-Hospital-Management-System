const ServicesGrid = () => {
  const services = [
    {
      title: "Queue No.",
      desc: "Check your real-time waiting status and get notified 15 mins before your slot.",
      icon: "confirmation_number",
      btn: "Know Queue No.",
    },
    {
      title: "Online Consult",
      desc: "Tele-medicine sessions with senior residents available 24/7 from home.",
      icon: "video_chat",
      btn: "Book Consult",
    },
    {
      title: "Prescription",
      desc: "Digital prescriptions delivered instantly to your mobile app and local pharmacy.",
      icon: "prescriptions",
      btn: "Know Prescription",
    },
    {
      title: "Medicine",
      desc: "Home delivery of essential medicines with auto-refill reminders for chronic care.",
      icon: "vaccines",
      btn: "Know Medicine",
    },
  ];

  return (
    <section className="py-24 bg-surface-container-low/30 relative">
      <div className="mx-auto px-8 max-w-6xl">

        {}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
            Innovation in care
          </span>

          <h2 className="font-extrabold font-headline text-on-surface mb-6 leading-[1.1] tracking-tight text-4xl">
            Digital-First Care <span className="text-primary">Simplified.</span>
          </h2>

          <p className="text-on-surface-variant leading-relaxed mx-auto text-base">
            We've automated the essential hospital workflows to ensure you spend more time with doctors and less time in hallways.
          </p>
        </div>

        {}
        <div className="flex flex-wrap justify-center gap-6">

          {services.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-[2rem] shadow-[1px_3px_20px_0px_#a0aec0] hover:shadow-[1px_3px_20px_0px_#718096] hover:border-primary/50 hover:scale-105 transition-all duration-500 border border-slate-300 group flex flex-col items-center text-center w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] min-w-[240px] mb-6"
            >

              {}
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                <span
                  className="material-symbols-outlined text-4xl"
                  style={{ fontVariationSettings: "'wght' 300, 'FILL' 0" }}
                >
                  {item.icon}
                </span>
              </div>

              {}
              <h4 className="text-xl font-bold font-headline mb-3 text-on-surface tracking-tight">
                {item.title}
              </h4>

              {}
              <p className="text-on-surface-variant leading-relaxed mb-6 flex-grow text-sm">
                {item.desc}
              </p>

              {}
              <button className="w-full py-2.5 px-4 rounded-xl bg-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 shadow-[0px_0px_1px_1px_#a0aec0] text-sm">
                {item.btn}
              </button>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;