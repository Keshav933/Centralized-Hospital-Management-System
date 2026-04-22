import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useLabContext } from "../../context/LabContext";














const LabLayout = () => {

  const navigate             = useNavigate();
  const { labProfile, logout } = useLabContext();

  
  const [sidebarOpen, setSidebarOpen] = useState(true);

  
  const navLinks = [
    {
      name:  "Dashboard",
      path:  "/lab/dashboard",
      icon:  "dashboard",
    },
    {
      name:  "Test Orders",
      path:  "/lab/orders",
      icon:  "assignment",
    },
    {
      name:  "Upload Report",
      path:  "/lab/reports",
      icon:  "upload_file",
    },
    {
      name:  "Pricing",
      path:  "/lab/pricing",
      icon:  "payments",
    },
    {
      name:  "Slots",
      path:  "/lab/slots",
      icon:  "calendar_month",
    },
    {
      name:  "Settings",
      path:  "/lab/settings",
      icon:  "settings",
    },
  ];

  
  const handleLogout = () => {
    logout();
    navigate("/login/lab");
  };

  return (
    <div className="flex min-h-screen bg-surface">

      {}
      <aside
        className={`
          ${sidebarOpen ? "w-64" : "w-20"}
          bg-white
          shadow-[2px_0px_10px_0px_#cbd5e0]
          flex flex-col
          transition-all duration-300
          fixed top-0 left-0 h-full z-40
        `}
      >

        {}
        <div className="flex items-center justify-between px-4 h-20 border-b border-gray-100">

          {sidebarOpen && (
            <div>
              <p className="text-xl font-extrabold text-primary">MediVerse</p>
              <p className="text-xs text-gray-400 font-medium">Lab Portal</p>
            </div>
          )}

          {}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center hover:bg-primary/10 transition"
          >
            <span className="material-symbols-outlined text-primary text-xl">
              {sidebarOpen ? "chevron_left" : "chevron_right"}
            </span>
          </button>

        </div>

        {}
        {sidebarOpen && (
          <div className="mx-3 mt-4 mb-2 p-3 bg-primary/8 rounded-xl">
            <p className="text-xs text-gray-400 font-medium">Logged in as</p>
            <p className="text-sm font-bold text-primary truncate">
              {labProfile?.labName || "Lab Admin"}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {labProfile?.address?.city || ""}
            </p>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl font-semibold transition-all duration-200
                ${isActive
                  ? "bg-primary text-white shadow-md"
                  : "text-gray-500 hover:bg-primary/8 hover:text-primary"
                }`
              }
            >
              {}
              <span className="material-symbols-outlined text-xl shrink-0">
                {link.icon}
              </span>

              {}
              {sidebarOpen && (
                <span className="text-sm">{link.name}</span>
              )}

            </NavLink>
          ))}

        </nav>

        {}
        <div className="px-3 py-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className={`
              flex items-center gap-3 px-3 py-3 rounded-xl
              w-full text-red-500 hover:bg-red-50
              font-semibold transition
            `}
          >
            <span className="material-symbols-outlined text-xl shrink-0">
              logout
            </span>
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>

      </aside>

      {}
      <div
        className={`
          flex-1 flex flex-col
          ${sidebarOpen ? "ml-64" : "ml-20"}
          transition-all duration-300
        `}
      >

        {}
        <header className="fixed top-0 right-0 z-30 bg-white shadow-[0px_2px_10px_0px_#cbd5e0] h-20 flex items-center px-6 gap-4"
          style={{ left: sidebarOpen ? "256px" : "80px", transition: "left 0.3s" }}
        >

          {}
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-700">
              {labProfile?.labName || "Lab Dashboard"}
            </h2>
            <p className="text-xs text-gray-400">
              {new Date().toDateString()}
            </p>
          </div>

          {}
          <div className={`
            px-3 py-1.5 rounded-full text-xs font-bold
            ${labProfile?.status === "verified"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
            }
          `}>
            <span className="material-symbols-outlined text-sm align-middle mr-1">
              {labProfile?.status === "verified" ? "verified" : "pending"}
            </span>
            {labProfile?.status === "verified" ? "Verified" : "Pending Approval"}
          </div>

          {}
          <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-primary/10 transition relative">
            <span className="material-symbols-outlined text-gray-500">
              notifications
            </span>
            {}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {}
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
            {labProfile?.ownerName?.charAt(0)?.toUpperCase() || "L"}
          </div>

        </header>

        {}
        {}
        <main className="pt-20 flex-1 bg-gray-50 overflow-y-auto">
          <Outlet />
        </main>

      </div>

    </div>
  );

};

export default LabLayout;
