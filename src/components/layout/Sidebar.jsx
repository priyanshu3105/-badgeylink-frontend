import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Bell, User, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const Sidebar = ({ onCreatePost }) => {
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
    <aside className="hidden lg:block w-64 sticky top-16 h-[calc(100vh-4rem)] p-4">
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-4 px-4 py-3 rounded-xl transition-all
                ${isActive(item.path)
                  ? 'bg-primary-500 text-white font-semibold'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                }
              `}
            >
              <Icon size={24} />
              <span className="text-lg">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <Button
        fullWidth
        className="mt-6"
        onClick={onCreatePost}
      >
        <PlusCircle size={20} />
        <span>Create Post</span>
      </Button>
    </aside>
  );
};

export default Sidebar;