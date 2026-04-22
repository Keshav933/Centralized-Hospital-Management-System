import StatsCards from "./StatsCards";

const Header = () => {
  return (
    <header className="mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

        <div>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight">
            Cardiology Department
          </h1>

          <p className="text-xl text-primary font-medium mt-2 flex items-center gap-2">
            <span className="material-symbols-outlined">clinical_notes</span>
            Patient Queue Number Dashboard
          </p>
        </div>

        <StatsCards />

      </div>
    </header>
  );
};

export default Header;