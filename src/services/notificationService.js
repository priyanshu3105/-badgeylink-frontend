import { alertService } from './alertService';

// Notification service uses alert service from backend
export const notificationService = {
  // Get notifications/alerts for a user
  getNotifications: async (userId) => {
    try {
      return await alertService.getAlerts(userId);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  },

  // Get notification count
  getNotificationCount: async (userId) => {
    try {
      return await alertService.getAlertsCount(userId);
    } catch (error) {
      console.error('Error fetching notification count:', error);
      return 0;
    }
  },

  // Note: Backend doesn't have mark as read/delete endpoints yet
  // These are placeholders for future implementation
  markAsRead: async (notificationId) => {
    console.warn('Mark as read not implemented in backend yet');
    return null;
  },

  deleteNotification: async (notificationId) => {
    console.warn('Delete notification not implemented in backend yet');
    return null;
  },

  markAllAsRead: async (userId) => {
    console.warn('Mark all as read not implemented in backend yet');
    return null;
  },
};