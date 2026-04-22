
import Hero from './Hero';
import QuickCards from './QuickCards';
import ServicesGrid from './ServicesGrid';
import Departments from './Departments';
import MedicalEcosystem from './MedicalEcosystem';
import Journey from './Journey';

const Home = () => {
  return (
    <div className="bg-background text-on-surface font-body">
    <Hero/>
    <QuickCards/>
    <ServicesGrid/>
    <Departments/>
    <MedicalEcosystem/>
    <Journey/>
    
    </div>
  );
};

export default Home;