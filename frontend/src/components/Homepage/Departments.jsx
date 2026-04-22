import { NavLink } from "react-router-dom";

const Departments = () => {
  const smallCards = [
    {
      title: "Pediatrics",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQF9_fmnT6yW3lg-VymDLtbsL1l_0ZCAj2BZExogb3HjWRApDH3c9PbUFcIGnGfeJ_50mfnG3NnoXeUy5FimKfug0djgZ-gdsxPW5_kXeo1Uje5oZvpq1GLwRMhg-EHSNk3azQh8Zmcfz0_TBsYAoiZE367DmzBqxiz_V5vW7-_EiE7DODz-soKq9IdAoGatBHbjg1-KxehP1xgmDLl5_rLsuQvCLhQogingkKiwz2cakpSEtkowYVtwOnSL5meiqQg06kxiIdwP91",
      alt: "Pediatrics",
    },
    {
      title: "Orthopedics",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXHURZiumkdgXYkLnV7cbjVVevEOvpofNnAivMpv3UAhFzjhzq3Ga_sV9qiqZmAUf3MxQ5cZECMa0zadMvCIUODdazh7_j_zCNzFlA-iRS3b7ro57RX5mpEDOKM_CFbsQ70eGdio29HpGmZNceMZFZuNuCcxdXzpYdLixdjCaKkJzCb1ey8LA3QTZNy0kYR81cbQ9qrcl25xYDgYXpw74oq0vwZX2q_N0qzrSbArJv2S4kloZTahZLC6tQ1Gg2Ys2nJOrHb86GbVfH",
      alt: "Orthopedics",
    },
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-8">

        {}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold font-headline text-on-surface mb-4">
            Our Specialized Departments
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[600px]">

          {}
          <div className="md:col-span-8 bg-surface-container-high rounded-[2rem] overflow-hidden relative group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAr1l1R5igTsbuq7-W2cA72a_u4MF8oJ4YpRsjrvkCn0pD7ttUEZTnAd0krE1bAifP_3KZyk9tgdSyCD6ylRuSy36nS9VbZdPtLbeXb2fonqFKtJ5YcsVARSscJQKGJ_cdvyXJXuGeavP5cC4LO5WEebkfJGir_R6NqKQ5Lp1_MFb5g-LHkDtKkdg1FU1tOBy31AiWq2PCunqMF3ZOSinP9F6oMpYxM1xfKbHsTp3yQgGefC7vmmBYKe7L3tgz8s_Fsv5pwliPOZb2I"
              alt="Cardiology Department"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
              <h4 className="text-white text-3xl font-bold font-headline">
                Cardiology &amp; Heart Care
              </h4>
              <p className="text-white/80 mt-2 max-w-md">
                Precision diagnostics and minimally invasive cardiac procedures by global experts.
              </p>
            </div>
          </div>

          {}
          <div className="md:col-span-4 bg-primary rounded-[2rem] p-10 flex flex-col justify-center text-on-primary">
            <span className="material-symbols-outlined text-5xl mb-6">
              neurology
            </span>

            <h4 className="text-2xl font-bold font-headline mb-4">
              Neurology
            </h4>

            <p className="text-on-primary/80 mb-6">
              Specialized care for neurological disorders with advanced brain-mapping technology.
            </p>

            <NavLink
              to="#"
              className="inline-flex items-center gap-2 font-bold text-secondary-fixed"
            >
              View Specialists
              <span className="material-symbols-outlined">
                arrow_outward
              </span>
            </NavLink>
          </div>

          {}
          {smallCards.map((card, index) => (
            <div
              key={index}
              className="md:col-span-4 bg-surface-container-high rounded-[2rem] overflow-hidden relative group"
            >
              <img
                src={card.img}
                alt={card.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-black/40 p-8 flex flex-col justify-end">
                <h4 className="text-white text-xl font-bold font-headline">
                  {card.title}
                </h4>
              </div>
            </div>
          ))}

          {}
          <div className="md:col-span-4 bg-secondary rounded-[2rem] p-10 flex items-center justify-between text-on-secondary">
            <div className="font-headline font-bold">
              <div className="text-3xl">24+</div>
              <div className="text-sm opacity-80">More Departments</div>
            </div>

            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined">
                grid_view
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Departments;