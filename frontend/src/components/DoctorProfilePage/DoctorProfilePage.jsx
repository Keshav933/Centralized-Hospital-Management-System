
import Hero from "./Hero";
import ProfileInfo from "./ProfileInfo";
import AvailabilityCard from "./AvailabilityCard";
import LocationCard from "./LocationCard";


const DoctorProfilePage = () => {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">

   

      <main className="pt-24 pb-20">
        <Hero />

        <section className="px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">

            <ProfileInfo />

            <div className="md:col-span-5 space-y-8">
              <AvailabilityCard />
              <LocationCard />
            </div>

          </div>
        </section>
      </main>

     
    </div>
  );
};

export default DoctorProfilePage;