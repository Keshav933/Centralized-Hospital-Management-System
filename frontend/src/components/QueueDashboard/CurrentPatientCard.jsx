const CurrentPatientCard = () => {
  return (
    <div
      className="relative overflow-hidden rounded-[2rem] p-8 text-white shadow-[0px_20px_40px_rgba(0,104,93,0.15)]"
      style={{ background: "linear-gradient(135deg, #00685d 0%, #008376 100%)" }}
    >
      <div className="flex justify-between items-center">

        <div>
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase mb-4 inline-block">
            Proceeding Now
          </span>

          <h3 className="text-8xl font-black">#042</h3>
          <p className="text-primary-fixed font-semibold">
            Room 4 • Dr. Julian Vance
          </p>
        </div>

        <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
          <p className="text-sm opacity-80">Patient Identity</p>
          <p className="text-2xl font-bold">M. Thompson</p>

          <div className="mt-4 flex items-center gap-2">
            <span className="material-symbols-outlined">ecg</span>
            <span className="text-xs font-bold">VITALS STABLE</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CurrentPatientCard;