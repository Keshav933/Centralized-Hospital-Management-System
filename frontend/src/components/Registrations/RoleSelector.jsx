import { NavLink} from "react-router-dom";
const RoleSelector = () => {
  
  const roles = [
    { name: "Patient", category: "patient", icon: "person" },
    { name: "Hospital", category: "hospital", icon: "apartment" },
    { name: "Pathology", category: "lab", icon: "science" },
    { name: "Doctor", category: "doctor", icon: "medical_services" },
  ];

  return (
    <div className="flex flex-wrap h-auto justify-center gap-6 sm:gap-10 mb-16 mt-16 max-w-2xl mx-auto  ">
      {roles.map((role, i) => (
        <NavLink to={`/regisformtemp/${role.category}`}>
          {({ isActive }) => (
            <div
              key={i}
              className={`hover:border-b-emerald-700 hover:border-b-8 border-2 border-black-300 relative shadow-[0px_0px_5px_2px_#718096] w-20 h-20 sm:w-[7rem] sm:h-[7rem] rounded-lg flex flex-col items-center justify-center transition-all duration-300 cursor-pointer
      bg-surface-container-lowest shadow-xl
      ${isActive ? "ring-2 ring-primary transform scale-105 " : ""}`}
            >
              <div className="bg-primary-container/10 w-12 h-12 rounded-full flex items-center justify-center mb-2 text-primary">
                <span className="material-symbols-outlined text-3xl">
                  {role.icon}
                </span>
              </div>

              <h3 className="sm:text-[1rem] text-[0.75rem] font-bold text-on-surface">
                {role.name}
              </h3>

              {isActive && (
                <div className="absolute -top-1 left-[94px] -translate-x-1/2 bg-primary text-on-primary text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-lg z-10">
                  Selected
                </div>
              )}
            </div>
          )}
        </NavLink>
      ))}
    </div>
  );
};

export default RoleSelector;
