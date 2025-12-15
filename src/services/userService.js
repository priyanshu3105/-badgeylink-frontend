// import api from './api';

// export const userService = {
//   // Create a new user
//   createUser: async (name) => {
//     try {
//       const response = await api.post(`/users/create?name=${encodeURIComponent(name)}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error creating user:', error);
//       throw error;
//     }
//   },

//   // Get all users - NOTE: Your backend doesn't have this endpoint
//   // We'll need to maintain a local list or ask backend team to add GET /users
//   getAllUsers: async () => {
//     // WORKAROUND: Since backend doesn't have this, we'll use hardcoded users
//     // TODO: Ask backend team to add GET /users endpoint
//     return [
//       { id: '1', name: 'Anvesh' },
//       { id: '2', name: 'LSiddhu' },
//       { id: '3', name: 'Priyanshu' },
//       { id: '4', name: 'Shakti' },
//       { id: '5', name: 'Lisa' },
//     ];
//   },

//   // Follow a user
//   followUser: async (userId, targetUserId) => {
//     try {
//       const response = await api.post(`/users/${userId}/follow/${targetUserId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error following user:', error);
//       throw error;
//     }
//   },

//   // Unfollow a user
//   unfollowUser: async (userId, targetUserId) => {
//     try {
//       const response = await api.post(`/users/${userId}/unfollow/${targetUserId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error unfollowing user:', error);
//       throw error;
//     }
//   },

//   // Get users that current user is following
//   getFollowing: async (userId) => {
//     try {
//       const response = await api.get(`/users/${userId}/following`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching following:', error);
//       throw error;
//     }
//   },

//   // Get user's followers
//   getFollowers: async (userId) => {
//     try {
//       const response = await api.get(`/users/${userId}/followers`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching followers:', error);
//       throw error;
//     }
//   },
// };
// import api from './api';

// export const userService = {
//   // Create a new user
//   createUser: async (name) => {
//     try {
//       const response = await api.post(
//         `/users/create`,
//         null,
//         {
//           params: { name }
//         }
//       );
//       return response.data;
//     } catch (error) {
//       console.error('Error creating user:', error);
//       throw error;
//     }
//   },

//   // Get all users - hardcoded since backend doesn't have this endpoint
//   getAllUsers: async () => {
//     return [
//       { id: '1', name: 'Anvesh' },
//       { id: '2', name: 'LSiddhu' },
//       { id: '3', name: 'Priyanshu' },
//       { id: '4', name: 'Shakti' },
//       { id: '5', name: 'Lisa' },
//     ];
//   },

//   // Get user by ID - Workaround since backend doesn't have this
//   getUserById: async (userId) => {
//     // Return mock data based on ID
//     const users = {
//       '1': { id: '1', name: 'Anvesh' },
//       '2': { id: '2', name: 'LSiddhu' },
//       '3': { id: '3', name: 'Priyanshu' },
//       '4': { id: '4', name: 'Shakti' },
//       '5': { id: '5', name: 'Lisa' },
//     };
//     return users[userId] || { id: userId, name: `User ${userId}` };
//   },

//   // Follow a user
//   followUser: async (userId, targetUserId) => {
//     try {
//       const response = await api.post(`/users/${userId}/follow/${targetUserId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error following user:', error);
//       throw error;
//     }
//   },

//   // Unfollow a user
//   unfollowUser: async (userId, targetUserId) => {
//     try {
//       const response = await api.post(`/users/${userId}/unfollow/${targetUserId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error unfollowing user:', error);
//       throw error;
//     }
//   },

//   // Get users that current user is following
//   getFollowing: async (userId) => {
//     try {
//       const response = await api.get(`/users/${userId}/following`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching following:', error);
//       return [];
//     }
//   },

//   // Get user's followers
//   getFollowers: async (userId) => {
//     try {
//       const response = await api.get(`/users/${userId}/followers`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching followers:', error);
//       return [];
//     }
//   },
// };
import api from './api';

export const userService = {
  // Get all users
  getAllUsers: async () => {
    try {
      const response = await api.get('/users');
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // Get user by ID
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  // Create new user
  createUser: async (name) => {
    try {
      const response = await api.post('/users/create', null, {
        params: { name }
      });
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Follow a user
  followUser: async (followerId, targetId) => {
    try {
      const response = await api.post(`/users/${followerId}/follow/${targetId}`);
      return response.data;
    } catch (error) {
      console.error('Error following user:', error);
      throw error;
    }
  },

  // Unfollow a user
  unfollowUser: async (followerId, targetId) => {
    try {
      const response = await api.post(`/users/${followerId}/unfollow/${targetId}`);
      return response.data;
    } catch (error) {
      console.error('Error unfollowing user:', error);
      throw error;
    }
  },

  // Get user's followers
  getFollowers: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}/followers`);
      return response.data;
    } catch (error) {
      console.error('Error fetching followers:', error);
      return [];
    }
  },

  // Get users that current user is following
  getFollowing: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}/following`);
      return response.data;
    } catch (error) {
      console.error('Error fetching following:', error);
      return [];
    }
  },

  // Get posts by specific user
  getUserPosts: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}/posts`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user posts:', error);
      return [];
    }
  }
};