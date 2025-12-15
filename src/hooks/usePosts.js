// import { useState, useEffect, useCallback } from 'react';
// import { postService } from '../services/postService';
// import { useAuth } from '../context/AuthContext';
// import { useNotification } from '../context/NotificationContext';
// import { FEED_REFRESH_INTERVAL } from '../utils/constants';

// export const usePosts = (type = 'feed') => {
//   const { currentUser } = useAuth();
//   const { showError } = useNotification();
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const fetchPosts = useCallback(async (showLoader = true) => {
//     if (!currentUser) return;
    
//     try {
//       if (showLoader) setLoading(true);
      
//       let data;
//       // TODO: This will fetch data from your backend
//       switch (type) {
//         case 'feed':
//           data = await postService.getFeed(currentUser.id);
//           break;
//         case 'all':
//           data = await postService.getAllPosts();
//           break;
//         case 'user':
//           data = await postService.getPostsByUser(currentUser.id);
//           break;
//         default:
//           data = await postService.getFeed(currentUser.id);
//       }
      
//       setPosts(data);
//     } catch (error) {
//       showError('Failed to load posts');
//       console.error('Error fetching posts:', error);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, [currentUser, type, showError]);

//   const refresh = useCallback(() => {
//     setRefreshing(true);
//     fetchPosts(false);
//   }, [fetchPosts]);

//   useEffect(() => {
//     fetchPosts();
    
//     // Auto-refresh feed
//     const interval = setInterval(() => {
//       fetchPosts(false);
//     }, FEED_REFRESH_INTERVAL);

//     return () => clearInterval(interval);
//   }, [fetchPosts]);

//   return { posts, loading, refreshing, refresh, refetch: fetchPosts };
// };

import { useState, useEffect, useCallback } from 'react';
import { postService } from '../services/postService';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { FEED_REFRESH_INTERVAL } from '../utils/constants';

export const usePosts = (type = 'feed') => {
  const { currentUser } = useAuth();
  const { showError } = useNotification();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPosts = useCallback(async (showLoader = true) => {
    if (!currentUser) {
      setLoading(false);
      return;
    }
    
    try {
      if (showLoader) setLoading(true);
      
      // Always fetch feed
      const data = await postService.getFeed(currentUser.id);
      // Sort by createdAt (newest first), then by ID for stability
      const sortedData = Array.isArray(data) ? [...data].sort((a, b) => {
        // Primary sort: by createdAt (newest first)
        if (a.createdAt && b.createdAt) {
          const dateDiff = new Date(b.createdAt) - new Date(a.createdAt);
          if (dateDiff !== 0) return dateDiff;
        } else if (!a.createdAt && b.createdAt) return 1;
        else if (a.createdAt && !b.createdAt) return -1;
        // Secondary sort: by ID (higher ID = newer) for stability
        return (b.id || 0) - (a.id || 0);
      }) : [];
      setPosts(sortedData);
    } catch (error) {
      console.error('Error fetching posts:', error);
      // Don't show error on auto-refresh
      if (showLoader) {
        showError('Failed to load posts');
      }
      setPosts([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [currentUser, showError]);

  const refresh = useCallback(() => {
    setRefreshing(true);
    fetchPosts(false);
  }, [fetchPosts]);

  useEffect(() => {
    fetchPosts();
    
    // Auto-refresh feed
    const interval = setInterval(() => {
      if (currentUser) {
        fetchPosts(false);
      }
    }, FEED_REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [fetchPosts, currentUser]);

  return { posts, loading, refreshing, refresh, refetch: fetchPosts };
};