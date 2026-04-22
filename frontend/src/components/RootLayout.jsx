import { Outlet } from 'react-router-dom';
import Navbar from './Layouts/Navbar';
 const RootLayout = () => {
  return (
    <div>
      <Navbar/>
      <main class='bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-200 via-green-200 to-green-300'>
        {}
        
        <Outlet /> 
      </main>
      <footer>Shared Footer</footer>
    </div>
  );
};

export default RootLayout;