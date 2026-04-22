function Hero() {
  const buttons = [
    {
      text: "Book Appointment",
      icon: "calendar_today",
      className:
        "bg-primary text-on-primary px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:shadow-xl transition-all",
    },
    {
      text: "Watch Demo",
      icon: "play_circle",
      className:
        "px-8 py-4 rounded-full font-bold text-primary border-2 border-primary/20 flex items-center gap-2 hover:bg-surface-container-low transition-all",
    },
  ];

  return (
    <main className="pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {}
          <div className="z-10">

            <span className="inline-block py-1 px-4 rounded-full bg-secondary-container text-on-secondary-container font-semibold text-xs tracking-widest uppercase mb-6">
              Patient Centric Care
            </span>

            <h1 className="text-6xl font-extrabold font-headline leading-tight text-on-surface mb-6">
              Skip the Wait.<br />
              <span className="text-primary">Track Your Turn.</span>
            </h1>

            <div className="text-2xl text-on-surface-variant font-medium mb-10 h-8 flex items-center gap-2">
              <span>Access Healthcare —</span>

              <span className="cycle-container font-bold text-primary">
                {["Anytime", "Anywhere"].map((item, i) => (
                  <span key={i} className="cycle-item">
                    {item}
                  </span>
                ))}
              </span>
            </div>

            {}
            <div className="flex flex-wrap gap-4">
              {buttons.map((btn, i) => (
                <button key={i} className={btn.className}>
                  {btn.text}
                  <span className="material-symbols-outlined">
                    {btn.icon}
                  </span>
                </button>
              ))}
            </div>

          </div>

          {}
          <div className="relative">

            <div className="absolute -top-10 -right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>

            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP0FEEDlmenK6ffoteC8BDYNFf4IiBueuZgHcntZYsiW34zp6XK6nL58_Qjwwhr300w1CnNfv7aj_qMsvxEjgMTsLe53uWObqNnfk1kc2rjsgaDs-_CYrcNaKyCIBZqvDL309OQEE8n5fwbd-dGn6BRVwhSPUNegGjlfslA5OI3WqwF8bjO-NZG_MAhX2tCTw_lY-MwKKJ5vQCEFumzwKx7OOBFKp7V6KqtuqFXvyGmZaLsaaXnv2qVi1soQdbS8BLv1bL_QYXdkhI"
              className="rounded-[2.5rem] shadow-2xl relative z-10 w-full object-cover h-[500px]"
              alt="hero"
            />

          </div>

        </div>

      </div>
    </main>
  );
}

export default Hero;