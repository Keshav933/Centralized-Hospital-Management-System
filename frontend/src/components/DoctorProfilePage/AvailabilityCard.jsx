const AvailabilityCard = () => {
  return (
    <div className="bg-primary text-on-primary p-8 rounded-[2rem] shadow-xl">

      <h2 className="text-2xl font-bold mb-6">Clinic Timings</h2>

      <div className="space-y-4">
        <div className="flex justify-between border-b border-white/20 pb-2">
          <span>Monday - Saturday</span>
          <span>10:00 AM - 07:00 PM</span>
        </div>

        <div className="flex justify-between">
          <span>Sunday</span>
          <span className="italic opacity-75">Emergency Only</span>
        </div>
      </div>

      <div className="mt-6">
        <a href="tel:+919123456789" className="text-xl font-bold">
          +91 91234 56789
        </a>
      </div>

    </div>
  );
};

export default AvailabilityCard;