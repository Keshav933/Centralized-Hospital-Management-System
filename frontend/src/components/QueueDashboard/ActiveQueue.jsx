import CurrentPatientCard from "./CurrentPatientCard";
import UpcomingQueue from "./UpcomingQueue";

const ActiveQueue = () => {
  return (
    <section className="lg:col-span-8 space-y-6">

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <span className="w-2 h-8 bg-primary rounded-full"></span>
          Active Queue Sequence
        </h2>

        <span className="px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold">
          LIVE UPDATING
        </span>
      </div>

      <CurrentPatientCard />
      <UpcomingQueue />

    </section>
  );
};

export default ActiveQueue;