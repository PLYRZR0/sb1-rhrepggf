import { Link, useLocation } from 'react-router-dom';
import { Users, BarChart3, ClipboardList } from 'lucide-react';

const menuItems = [
  {
    label: 'Dashboard',
    path: '/admin',
    icon: BarChart3
  },
  {
    label: 'Gebruikers',
    path: '/admin/users',
    icon: Users
  },
  {
    label: 'Audit Log',
    path: '/admin/audit-log',
    icon: ClipboardList
  }
];

export function AdminSidebar() {
  const location = useLocation();

  return (
    <nav className="w-64 bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-4">
      <ul className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${
                  isActive
                    ? 'bg-gold-400/10 text-gold-400'
                    : 'text-gray-400 hover:bg-dark-800/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}