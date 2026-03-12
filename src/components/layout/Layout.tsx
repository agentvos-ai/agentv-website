import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Newsletter from '../ui/Newsletter';

export default function Layout() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Newsletter />
      <Footer />
    </div>
  );
}
