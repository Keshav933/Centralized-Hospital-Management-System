const Journey = () => {
  const steps = [
    {
      title: "Registration",
      desc: "Fast-track digital check-in with your unique patient ID.",
      number: "01"
    },
    {
      title: "Consultation",
      desc: "In-depth session with specialized experts and diagnostics.",
      number: "02"
    },
    {
      title: "Care Plan",
      desc: "Personalized treatment and medicine management.",
      number: "03"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-extrabold font-headline mb-6">
            The Journey to Recovery
          </h2>
          <p className="text-on-surface-variant">
            We've refined every touchpoint of your experience.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              
              <div className="w-20 h-20 bg-primary-container/10 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                <span className="text-primary font-bold text-2xl">
                  {step.number}
                </span>
              </div>

              <h5 className="text-xl font-bold font-headline mb-2">
                {step.title}
              </h5>

              <p className="text-sm text-on-surface-variant px-4">
                {step.desc}
              </p>

            </div>
          ))}

          {}
          <div className="relative text-center">
            <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
              <span className="text-secondary material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                task_alt
              </span>
            </div>

            <h5 className="text-xl font-bold font-headline mb-2">
              Satisfaction
            </h5>

            <p className="text-sm text-on-surface-variant px-4">
              Continuous post-care support and wellness tracking.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Journey;