const UpcomingQueue = () => {
  const queue = [ "#048", "#048", "#048", "#048", "#048", "#048", "#048"];

  return (
    <div className="shadow-[1px_1px_2px_2px_#1a202c]  bg-surface-container-low rounded-[1.5rem] p-6">
      <h3 className="text-sm font-bold text-outline uppercase mb-4 text-red-600 ">
        Upcoming Sequence
      </h3>

      <div className="  flex flex-wrap gap-4">
        {queue.map((q, i) => (
          <div key={i} className=" animate-bounce bg-surface-container-lowest px-6 py-4 rounded-xl shadow-[2px_2px_2px_2px_#1a202c] text-center min-w-[100px]">
            <p className="text-2xl font-bold">{q}</p>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingQueue;