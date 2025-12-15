import api from './api';

export const likeService = {
  // Like a post
  likePost: async (userId, postId) => {
    try {
      console.log('❤️ Liking post:', { userId, postId });
      const response = await api.post(
        `/posts/${postId}/like/${userId}`
      );
      console.log('✅ Post liked:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error liking post:', error);
      throw error;
    }
  },

  // Unlike a post
  unlikePost: async (userId, postId) => {
    try {
      console.log('💔 Unliking post:', { userId, postId });
      await api.delete(`/posts/${postId}/like/${userId}`);
      console.log('✅ Post unliked');
    } catch (error) {
      console.error('❌ Error unliking post:', error);
      throw error;
    }
  },

  // Get all likes for a post
  getLikesForPost: async (postId) => {
    try {
      const response = await api.get(`/posts/${postId}/likes`);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching post likes:', error);
      return [];
    }
  },

  // Get all likes by a user
  getLikesByUser: async (userId) => {
    try {
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      const response = await api.get(`/posts/user/${userIdNumber}/likes`);
      return response.data || [];
    } catch (error) {
      console.error('❌ Error fetching user likes:', error);
      return [];
    }
  },

  // Check if user has liked a post
  hasUserLiked: async (userId, postId) => {
    try {
      const likes = await likeService.getLikesForPost(postId);
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      return likes.some(like => like.userId === userIdNumber || like.user?.id === userIdNumber);
    } catch (error) {
      console.error('❌ Error checking if user liked post:', error);
      return false;
    }
  },

  // Get like count for a post
  getLikeCount: async (postId) => {
    try {
      const likes = await likeService.getLikesForPost(postId);
      return likes.length || 0;
    } catch (error) {
      console.error('❌ Error fetching like count:', error);
      return 0;
    }
  }
};

