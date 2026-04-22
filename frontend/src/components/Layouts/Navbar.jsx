import { Navigate, NavLink ,useNavigate} from "react-router-dom";

const Navbar = () => {
  const Navigate =useNavigate();
  const navLinks = [
    { name: "Hospital", path: "/" },
    { name: "Doctors", path: "/doctors" },
    { name: "Pharmacy", path: "/pharmacy" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Token", path: "/token" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-[0px_9px_14px_0px_#cbd5e0]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-20">
        
        <div className="text-2xl font-bold text-teal-900 font-headline">
          MediVerse
        </div>

        <div className="hidden md:flex items-center space-x-8 font-semibold">
          {navLinks.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-teal-700 border-b-2 border-teal-700 pb-1"
                  : "text-slate-600 hover:text-teal-600"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div>
          <button onClick={()=>{Navigate("/login/:cat");}} className=" mr-2 bg-primary text-on-primary px-6 py-2.5 rounded-full font-semibold">
          Login
        </button>
        <button onClick={()=>{Navigate("/regisformtemp")}}className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-semibold">
          Registration
        </button>
        </div>
      </div>
        
    </nav>
  );
};

export default Navbar;