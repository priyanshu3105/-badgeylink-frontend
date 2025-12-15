// import api from './api';

// export const postService = {
//   // Create a new post
//   createPost: async (userId, message) => {
//     try {
//       const response = await api.post(
//         `/posts/create?userId=${userId}&message=${encodeURIComponent(message)}`
//       );
//       return response.data;
//     } catch (error) {
//       console.error('Error creating post:', error);
//       throw error;
//     }
//   },

//   // Get feed for current user (posts from people they follow)
//   getFeed: async (userId) => {
//     try {
//       const response = await api.get(`/posts/feed/${userId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching feed:', error);
//       throw error;
//     }
//   },

//   // NOTE: Your backend doesn't have these endpoints
//   // Removed: getAllPosts, getPostsByUser, likePost, unlikePost
// };

// import api from './api';

// export const postService = {
//   // Create a new post
//   createPost: async (userId, message) => {
//     try {
//       // Backend expects query parameters
//       const response = await api.post(
//         `/posts/create`,
//         null,  // No body needed
//         {
//           params: {
//             userId: userId,
//             message: message
//           }
//         }
//       );
//       return response.data;
//     } catch (error) {
//       console.error('Error creating post:', error);
//       throw error;
//     }
//   },

//   // Get feed for current user
//   getFeed: async (userId) => {
//     try {
//       const response = await api.get(`/posts/feed/${userId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching feed:', error);
//       // Return empty array instead of throwing
//       return [];
//     }
// },
// };
import api from './api';

export const postService = {
  // Create a new post
  createPost: async (userId, message) => {
    try {
      console.log('📝 Creating post:', { userId, message });
      
      // Ensure userId is a number
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      
      // Backend expects: /posts/create?userId=X&message=Y
      const response = await api.post('/posts/create', null, {
        params: {
          userId: userIdNumber,
          message: message.trim()
        }
      });
      
      console.log('✅ Post created:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error creating post:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      throw error;
    }
  },

  // Get feed for current user (posts from people they follow)
  getFeed: async (userId) => {
    try {
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      const response = await api.get(`/posts/feed/${userIdNumber}`);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching feed:', error);
      return [];
    }
  },

  // Get all posts
  getAllPosts: async () => {
    try {
      const response = await api.get('/posts');
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching all posts:', error);
      return [];
    }
  },

  // Get posts by specific user
  getPostsByUser: async (userId) => {
    try {
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      const response = await api.get(`/users/${userIdNumber}/posts`);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching user posts:', error);
      return [];
    }
  }
};