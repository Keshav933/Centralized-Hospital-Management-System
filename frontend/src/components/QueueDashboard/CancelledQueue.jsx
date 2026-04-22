const CancelledQueue = () => {

  const cancelled = [
    { id: "#039", status: "Running Time " },
    { id: "#041", status: "Running Time" }
  ];

  return (
    <aside className="lg:col-span-4 space-y-8 shadow-[0px_0px_2px_1px_#e53e3e] rounded-[2rem]">
      <div className="bg-surface-container-low rounded-[2rem] p-8">

        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
          <span className="material-symbols-outlined text-error">cancel</span>
          Canceled Numbers
        </h2>

        <div className="space-y-4">
          {cancelled.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 flex justify-between border-l-4 border-error shadow-[0px_0px_2px_1px_#e53e3e]"
            >
              <h4 className="text-2xl font-black">{item.id}</h4>
              <span className="text-xs text-error">{item.status}</span>
            </div>
          ))}
        </div>

      </div>
    </aside>
  );
};

export default CancelledQueue;