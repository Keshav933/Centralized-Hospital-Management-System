const StatsCards = () => {
  return (
    <div className="flex gap-4">
      <div className="bg-surface-container-low p-4 rounded-xl text-right shadow-[0px_0px_2px_1px_#48bb78]">
        <p className="text-xs font-bold text-outline uppercase">Active Doctors</p>
        <p className="text-2xl font-black text-secondary">08</p>
      </div>

      <div className=" shadow-[0px_0px_2px_1px_#48bb78] bg-surface-container-low p-4 rounded-xl text-right">
        <p className="text-xs font-bold text-outline uppercase">Est. Wait Time</p>
        <p className="text-2xl font-black text-tertiary">14 min</p>
      </div>
    </div>
  );
};

export default StatsCards;