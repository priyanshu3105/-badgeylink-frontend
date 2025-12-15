import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

const Toast = () => {
  const { notifications, removeNotification } = useNotification();

  const icons = {
    success: <CheckCircle className="text-green-500" size={20} />,
    error: <AlertCircle className="text-red-500" size={20} />,
    info: <Info className="text-blue-500" size={20} />
  };

  const bgColors = {
    success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={`
            ${bgColors[notification.type]}
            border p-4 rounded-lg shadow-lg
            flex items-center gap-3
            animate-in slide-in-from-right duration-300
          `}
        >
          {icons[notification.type]}
          <p className="flex-1 text-sm font-medium text-gray-900 dark:text-white">{notification.message}</p>
    
        <button
            onClick={() => removeNotification(notification.id)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><X size={16} />
        </button></div>
    ))}
</div>);};
export default Toast;