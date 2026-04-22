const FilterBar = () => {
  const filters = ["All Doctors", "Cardiology", "Pediatrics", "Neurology"];

  return (
    <div className="bg-white p-2 rounded-[2.5rem] flex flex-col lg:flex-row items-center gap-2 shadow-teal-900/5 shadow-2xl border-2 border-slate-300">

      <div className="flex-1 w-full relative">
        <span className="material-symbols-outlined absolute left-6 top-3/4 hover:cursor-pointer -translate-y-1/2 text-primary">
          search
        </span>

        <input
          className="w-full pl-14 pr-6 py-4 rounded-full bg-transparent border-none focus:ring-0 text-on-surface font-body placeholder:text-slate-400"
          placeholder="Search by name, specialty, or clinic..."
        />
      </div>

      <div className="flex items-center gap-3 w-full lg:w-auto p-2">
        <div className="h-8 w-px bg-slate-200 hidden lg:block mx-2"></div>

        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {filters.map((item, i) => (
            <button
              key={i}
              className={`border-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap ${
                i === 0
                  ? "bg-primary text-on-primary shadow-md shadow-primary/20"
                  : "bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-primary transition-colors ring-1 ring-slate-200/50"
              }`}
            >
              {item}
            </button>
          ))}

          <button className="p-3 bg-slate-50 text-slate-500 rounded-full hover:bg-teal-50 hover:text-primary transition-colors ring-1 ring-slate-200/50">
            <span className="material-symbols-outlined text-xl">tune</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;