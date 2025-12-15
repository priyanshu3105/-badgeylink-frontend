// import api from './api';

// export const retweetService = {
//   // Create a retweet
//   createRetweet: async (userId, postId) => {
//     try {
//       const response = await api.post(`/retweets/create?userId=${userId}&postId=${postId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error creating retweet:', error);
//       throw error;
//     }
//   },

//   // Get all retweets by a user
//   getRetweetsByUser: async (userId) => {
//     try {
//       const response = await api.get(`/retweets/user/${userId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching user retweets:', error);
//       throw error;
//     }
//   },

//   // Get all retweets of a specific post
//   getRetweetsOfPost: async (postId) => {
//     try {
//       const response = await api.get(`/retweets/post/${postId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching post retweets:', error);
//       throw error;
//     }
//   },

//   // Get retweet count for a post
//   getRetweetCount: async (postId) => {
//     try {
//       const response = await api.get(`/retweets/count/${postId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching retweet count:', error);
//       throw error;
//     }
//   },

//   // Undo a retweet
//   undoRetweet: async (userId, postId) => {
//     try {
//       const response = await api.delete(`/retweets/undo?userId=${userId}&postId=${postId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error undoing retweet:', error);
//       throw error;
//     }
//   },

//   // Check if user has retweeted a post
//   checkRetweet: async (userId, postId) => {
//     try {
//       const response = await api.get(`/retweets/check?userId=${userId}&postId=${postId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error checking retweet:', error);
//       throw error;
//     }
//   },
// };
import api from './api';

export const retweetService = {
  // Create a retweet
  createRetweet: async (userId, postId) => {
    try {
      console.log('🔁 Creating retweet:', { userId, postId });
      const response = await api.post('/retweets/create', null, {
        params: {
          userId: typeof userId === 'string' ? parseInt(userId, 10) : userId,
          postId: typeof postId === 'string' ? parseInt(postId, 10) : postId
        }
      });
      console.log('✅ Retweet created:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error creating retweet:', error);
      throw error;
    }
  },

  // Undo a retweet
  undoRetweet: async (userId, postId) => {
    try {
      console.log('↩️ Undoing retweet:', { userId, postId });
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      const postIdNumber = typeof postId === 'string' ? parseInt(postId, 10) : postId;
      // Backend expects: DELETE /retweets/undo?userId=X&postId=Y
      const response = await api.delete('/retweets/undo', {
        params: {
          userId: userIdNumber,
          postId: postIdNumber
        }
      });
      console.log('✅ Retweet undone');
      return response.data;
    } catch (error) {
      console.error('❌ Error undoing retweet:', error);
      throw error;
    }
  },

  // Get retweets by user
  getRetweetsByUser: async (userId) => {
    try {
      const response = await api.get(`/retweets/user/${userId}`);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching user retweets:', error);
      return [];
    }
  },

  // Get retweets of a post
  getRetweetsOfPost: async (postId) => {
    try {
      const response = await api.get(`/retweets/post/${postId}`);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching post retweets:', error);
      return [];
    }
  },

  // Get retweet count for a post
  getRetweetCount: async (postId) => {
    try {
      const response = await api.get(`/retweets/count/${postId}`);
      return response.data || 0;
    } catch (error) {
      console.error('❌ Error fetching retweet count:', error);
      return 0;
    }
  },

  // Check if user has retweeted a post
  checkRetweet: async (userId, postId) => {
    try {
      const response = await api.get('/retweets/check', {
        params: {
          userId: typeof userId === 'string' ? parseInt(userId, 10) : userId,
          postId: typeof postId === 'string' ? parseInt(postId, 10) : postId
        }
      });
      return response.data || false;
    } catch (error) {
      console.error('❌ Error checking retweet:', error);
      return false;
    }
  }
};