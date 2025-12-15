// import api from './api';

// export const alertService = {
//   // Display alerts for a user
//   displayAlerts: async (userId) => {
//     try {
//       const response = await api.get(`/alerts/displayAlerts/${userId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching alerts:', error);
//       throw error;
//     }
//   },

//   // Get alert count for a user
//   getAlertsCount: async (userId) => {
//     try {
//       const response = await api.get(`/alerts/getAlertsCount/${userId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching alert count:', error);
//       throw error;
//     }
//   },
// };
import api from './api';

export const alertService = {
  // Get all alerts for a user
  getAlerts: async (userId) => {
    try {
      console.log('🔔 Fetching alerts for user:', userId);
      const response = await api.get(`/alerts/displayAlerts/${userId}`);
      console.log('✅ Alerts received:', response.data);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching alerts:', error);
      return [];
    }
  },

  // Get count of unread alerts
  getAlertsCount: async (userId) => {
    try {
      const response = await api.get(`/alerts/getAlertsCount/${userId}`);
      return response.data || 0;
    } catch (error) {
      console.error('❌ Error fetching alert count:', error);
      return 0;
    }
  }
};