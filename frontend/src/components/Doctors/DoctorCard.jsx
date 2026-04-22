const DoctorCard = ({ name, role, img, rating, hospital, status, statusColor }) => {
  return (
    <div className=" bg-white group card-gradient rounded-[2.5rem] p-6 shadow-[2px_2px_14px_0px_#2f855a] transition-all hover:shadow-[2px_2px_14px_2px_#4fd1c5] hover:scale-[1.03] transform  flex flex-col h-full border-2 border-slate-300">

      <div className="flex justify-between items-start mb-6">
        <div className="flex-1 pr-4 pt-1">
          <h3 className="font-headline font-bold text-xl text-teal-900 mb-1">{name}</h3>
          <p className="text-primary font-bold text-xs tracking-wide uppercase">{role}</p>
        </div>

        <div className="relative flex-shrink-0">
          <img src={img} alt={name} className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md" />

          <div className="absolute -bottom-1 -right-1 bg-white px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm border border-slate-100">
            <span className="material-symbols-outlined text-amber-500 text-[14px]">star</span>
            <span className="text-[11px] font-bold text-teal-900">{rating}</span>
          </div>
        </div>
      </div>

      <p className="text-slate-500 text-sm mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-slate-400 text-lg">location_on</span>
        {hospital}
      </p>

      <div className={`flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full w-fit ${statusColor}`}>
        <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
        <span className="text-xs font-bold uppercase tracking-wider">{status}</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="w-full bg-primary text-on-primary py-3.5 rounded-2xl font-headline font-bold text-sm hover:bg-primary-container transition-all active:scale-[0.98] shadow-md shadow-primary/10">
          Book
        </button>

        <button className=" border-2 w-full bg-teal-50 text-teal-700 py-3.5 rounded-2xl font-headline font-bold text-sm hover:shadow-[2px_2px_14px_0px_#2f855a] transition-all ">
          Profile
        </button>
      </div>

    </div>
  );
};

export default DoctorCard;