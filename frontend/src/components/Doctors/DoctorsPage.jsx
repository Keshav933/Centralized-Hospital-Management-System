
import DoctorsHeader from "./DoctorsHeader";
import FilterBar from "./FilterBar";
import DoctorsGrid from "./DoctorsGrid";

const DoctorsPage = () => {
  return (
    <>
      <main className="pt-32 pb-24 px-8 max-w-7xl mx-auto ">
        <DoctorsHeader />
        <FilterBar />
        <DoctorsGrid />
      </main>
    </>
  );
};

export default DoctorsPage;