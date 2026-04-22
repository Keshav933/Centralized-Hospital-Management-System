const DoctorsHeader = () => {
  return (
    <header className="mb-12 ">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
        
        <div className="max-w-2xl">
          <h1 className="font-headline font-extrabold text-5xl text-teal-900 tracking-tight mb-4">
            Our Medical Specialists
          </h1>

          <p className="text-slate-600 text-lg leading-relaxed max-w-xl">
            Connect with world-class practitioners dedicated to your holistic well-being.
          </p>
        </div>

        <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-headline font-bold text-sm flex items-center gap-2 hover:bg-primary-container transition-all active:scale-95 shadow-lg shadow-teal-900/10">
          <span className="material-symbols-outlined">calendar_today</span>
          Quick Appointment
        </button>

      </div>
    </header>
  );
};

export default DoctorsHeader;