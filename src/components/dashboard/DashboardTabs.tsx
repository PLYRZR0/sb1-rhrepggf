import { useState } from 'react';
import { ListingsTab } from './ListingsTab';
import { MessagesTab } from './MessagesTab';
import { UsersTab } from './UsersTab';
import { useAuth } from '../../lib/auth/hooks';

const TABS = [
  { id: 'listings', label: 'Mijn Advertenties' },
  { id: 'users', label: 'Gebruikers', roles: ['admin', 'beheerder'] }
] as const;

type TabId = typeof TABS[number]['id'];

export function DashboardTabs() {
  const [activeTab, setActiveTab] = useState<TabId>('listings');
  const { user } = useAuth();

  const visibleTabs = TABS.filter(tab => 
    !tab.roles || (user?.role && tab.roles.includes(user.role as 'admin' | 'beheerder'))
  );

  return (
    <div>
      <div className="border-b border-primary-500/20">
        <nav className="-mb-px flex space-x-8">
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${
                  activeTab === tab.id
                    ? 'border-primary-900 text-white'
                    : 'border-transparent text-gray-400 hover:text-primary-700 hover:border-primary-700'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-8">
        {activeTab === 'listings' && <ListingsTab />}
        {activeTab === 'users' && <UsersTab />}
      </div>
    </div>
  );
}