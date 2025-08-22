import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { A11yAnnouncer } from '../ui/A11yAnnouncer';

export function Layout() {
  return (
    <div className="min-h-screen bg-dark-800 flex flex-col">
      <A11yAnnouncer />
      <Header />
      <main id="main-content" className="flex-1 text-gray-100" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}