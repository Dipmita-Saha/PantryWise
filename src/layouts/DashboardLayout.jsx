import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import MobileNav from '../components/layout/MobileNav';
import { cn } from '../utils/helpers';

const routeTitles = {
  '/dashboard': 'Dashboard',
  '/items': 'Pantry',
  '/items/new': 'Add Item',
  '/analytics': 'Analytics',
  '/profile': 'Profile',
};

function getTitle(pathname) {
  if (routeTitles[pathname]) return routeTitles[pathname];
  if (pathname.startsWith('/items/')) return 'Edit Item';
  return 'PantryWise';
}

export default function DashboardLayout({ children }) {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

      {/* Main content */}
      <div className="lg:pl-64">
        <Navbar
          title={getTitle(location.pathname)}
          onMenuClick={() => setMobileNavOpen(true)}
        />
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
