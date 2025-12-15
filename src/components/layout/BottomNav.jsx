import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Bell, User, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const BottomNav = ({ onCreatePost }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/discover', icon: Search, label: 'Discover' },
    { path: '/notifications', icon: Bell, label: 'Notifications' },
    { path: `/profile/${currentUser?.id}`, icon: User, label: 'Profile' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.slice(0, 2).map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors
                ${isActive(item.path)
                  ? 'text-primary-500'
                  : 'text-gray-600 dark:text-gray-400'
                }
              `}
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}

        {/* Create Post Button */}
        <button
          onClick={onCreatePost}
          className="flex flex-col items-center gap-1 px-3 py-2 text-primary-500"
        >
          <div className="w-12 h-12 -mt-6 bg-primary-500 rounded-full flex items-center justify-center shadow-lg">
            <PlusCircle size={28} className="text-white" />
          </div>
        </button>

        {navItems.slice(2, 4).map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors
                ${isActive(item.path)
                  ? 'text-primary-500'
                  : 'text-gray-600 dark:text-gray-400'
                }
              `}
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;