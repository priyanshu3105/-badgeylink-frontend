// import React, { useState, useEffect } from 'react';
// import { Bell, RefreshCw } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { alertService } from '../services/alertService';
// import { useNotification } from '../context/NotificationContext';
// import { formatDate } from '../utils/formatDate';
// import LoadingSpinner from '../components/common/LoadingSpinner';
// import Button from '../components/common/Button';

// const NotificationsPage = () => {
//   const { currentUser } = useAuth();
//   const { showError } = useNotification();
//   const [alerts, setAlerts] = useState([]);
//   const [alertCount, setAlertCount] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   useEffect(() => {
//     fetchAlerts();
//     // Auto-refresh every 5 seconds
//     const interval = setInterval(fetchAlerts, 5000);
//     return () => clearInterval(interval);
//   }, [currentUser]);

//   const fetchAlerts = async (showLoader = !refreshing) => {
//     if (!currentUser) return;

//     if (showLoader) setLoading(true);
//     try {
//       const [alertsData, countData] = await Promise.all([
//         alertService.displayAlerts(currentUser.id),
//         alertService.getAlertsCount(currentUser.id)
//       ]);
//       setAlerts(alertsData || []);
//       setAlertCount(countData || 0);
//     } catch (error) {
//       showError('Failed to load alerts');
//       console.error('Error fetching alerts:', error);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     fetchAlerts(false);
//   };

//   if (loading) {
//     return <LoadingSpinner size="lg" text="Loading notifications..." />;
//   }

//   return (
//     <div className="max-w-2xl mx-auto">
//       {/* Header */}
//       <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-xl font-bold text-gray-900 dark:text-white">
//               Notifications
//             </h1>
//             {alertCount > 0 && (
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 {alertCount} {alertCount === 1 ? 'notification' : 'notifications'}
//               </p>
//             )}
//           </div>
//           <button
//             onClick={handleRefresh}
//             disabled={refreshing}
//             className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all ${
//               refreshing ? 'animate-spin' : ''
//             }`}
//           >
//             <RefreshCw size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Alerts List */}
//       <div className="divide-y divide-gray-200 dark:divide-gray-700">
//         {alerts.length === 0 ? (
//           <div className="text-center py-12">
//             <div className="text-gray-400 dark:text-gray-600 mb-2">
//               <Bell className="w-16 h-16 mx-auto" />
//             </div>
//             <p className="text-gray-500 dark:text-gray-400 text-lg">
//               No notifications yet
//             </p>
//             <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
//               When someone follows you or interacts with your posts, you'll see it here
//             </p>
//           </div>
//         ) : (
//           alerts.map((alert, index) => (
//             <div
//               key={index}
//               className="p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
//             >
//               <div className="flex gap-3">
//                 {/* Icon based on alert type */}
//                 <div className="flex-shrink-0 mt-1">
//                   <Bell className="text-primary-500" size={20} />
//                 </div>

//                 {/* Content */}
//                 <div className="flex-1 min-w-0">
//                   <p className="text-gray-900 dark:text-white whitespace-pre-wrap break-words">
//                     {alert.message || alert.text || alert}
//                   </p>
                  
//                   {alert.timestamp && (
//                     <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                       {formatDate(alert.timestamp)}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default NotificationsPage;
import React, { useState, useEffect } from 'react';
import { Bell, UserPlus, Repeat2, RefreshCw, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { alertService } from '../services/alertService';
import { useNotification } from '../context/NotificationContext';
import { formatDate } from '../utils/formatDate';
import Avatar from '../components/common/Avatar';
import LoadingSpinner from '../components/common/LoadingSpinner';

const NotificationsPage = () => {
  const { currentUser } = useAuth();
  const { showError } = useNotification();
  const [alerts, setAlerts] = useState([]);
  const [alertCount, setAlertCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAlerts();
  }, [currentUser]);

  const fetchAlerts = async (showLoader = true) => {
    if (!currentUser) return;

    if (showLoader) setLoading(true);
    else setRefreshing(true);

    try {
      const [alertsData, count] = await Promise.all([
        alertService.getAlerts(currentUser.id),
        alertService.getAlertsCount(currentUser.id)
      ]);
      
      setAlerts(alertsData);
      setAlertCount(count);
    } catch (error) {
      showError('Failed to load notifications');
      console.error('Error fetching alerts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    fetchAlerts(false);
  };

  const getAlertIcon = (content) => {
    // Determine icon based on alert content
    const contentLower = (content || '').toLowerCase();
    if (contentLower.includes('follow')) {
      return <UserPlus className="text-blue-500" size={20} />;
    }
    if (contentLower.includes('retweet')) {
      return <Repeat2 className="text-green-500" size={20} />;
    }
    if (contentLower.includes('like') || contentLower.includes('liked')) {
      return <Heart className="text-red-500" size={20} fill="currentColor" />;
    }
    if (contentLower.includes('tweeted') || contentLower.includes('post')) {
      return <Bell className="text-primary-500" size={20} />;
    }
    return <Bell className="text-gray-500" size={20} />;
  };

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading notifications..." />;
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              Notifications
            </h1>
            {alertCount > 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {alertCount} {alertCount === 1 ? 'notification' : 'notifications'}
              </p>
            )}
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all ${
              refreshing ? 'animate-spin' : ''
            }`}
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {alerts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-600 mb-2">
              <Bell className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No notifications yet
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              When someone follows you or posts, you'll see it here
            </p>
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div
              key={alert.id || index}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex gap-3">
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">
                  {getAlertIcon(alert.content || alert.message || alert.description)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 dark:text-white">
                    {alert.content || alert.message || alert.description || 'New notification'}
                  </p>

                  {/* Timestamp */}
                  {(alert.createdAt || alert.timestamp) && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {formatDate(alert.createdAt || alert.timestamp)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;