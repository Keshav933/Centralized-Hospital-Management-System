
import Header from "./Header";
import ActiveQueue from "./ActiveQueue";
import CancelledQueue from "./CancelledQueue";


const QueuePage = () => {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      <main className="pt-32 pb-20 px-8 max-w-screen-2xl mx-auto">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ActiveQueue />
          <CancelledQueue />
        </div>
      </main>
    </div>
  );
};

export default QueuePage;