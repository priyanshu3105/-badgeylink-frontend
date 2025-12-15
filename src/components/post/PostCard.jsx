import React, { useState, useEffect } from 'react';
import { Repeat2, MoreVertical, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { retweetService } from '../../services/retweetService';
import { likeService } from '../../services/likeService';
import { useNotification } from '../../context/NotificationContext';
import Avatar from '../common/Avatar';
import { formatDate } from '../../utils/formatDate';

const PostCard = ({ post, onPostUpdate }) => {
  const { currentUser } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  
  const [isRetweeted, setIsRetweeted] = useState(false);
  const [retweetCount, setRetweetCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    if (currentUser && post.id) {
      fetchRetweetData();
      fetchLikeData();
    }
  }, [post.id, currentUser]);

  const fetchRetweetData = async () => {
    try {
      const [count, hasRetweeted] = await Promise.all([
        retweetService.getRetweetCount(post.id),
        retweetService.checkRetweet(currentUser.id, post.id)
      ]);
      setRetweetCount(count);
      setIsRetweeted(hasRetweeted);
    } catch (error) {
      console.error('Error fetching retweet data:', error);
    }
  };

  const fetchLikeData = async () => {
    try {
      const [count, hasLiked] = await Promise.all([
        likeService.getLikeCount(post.id),
        likeService.hasUserLiked(currentUser.id, post.id)
      ]);
      setLikeCount(count);
      setIsLiked(hasLiked);
    } catch (error) {
      console.error('Error fetching like data:', error);
    }
  };

  const handleRetweet = async (e) => {
    e.stopPropagation();
    if (loading || !currentUser) return;
    
    setLoading(true);
    try {
      if (isRetweeted) {
        await retweetService.undoRetweet(currentUser.id, post.id);
        setIsRetweeted(false);
        setRetweetCount(prev => prev - 1);
        showSuccess('Rebadge removed');
      } else {
        await retweetService.createRetweet(currentUser.id, post.id);
        setIsRetweeted(true);
        setRetweetCount(prev => prev + 1);
        showSuccess('Rebadged!');
      }
      if (onPostUpdate) onPostUpdate();
    } catch (error) {
      showError('Failed to update rebadge');
      console.error('Error toggling retweet:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (e) => {
    e.stopPropagation();
    if (likeLoading || !currentUser) return;
    
    setLikeLoading(true);
    try {
      if (isLiked) {
        await likeService.unlikePost(currentUser.id, post.id);
        setIsLiked(false);
        setLikeCount(prev => Math.max(0, prev - 1));
        showSuccess('Like removed');
      } else {
        await likeService.likePost(currentUser.id, post.id);
        setIsLiked(true);
        setLikeCount(prev => prev + 1);
        showSuccess('Liked!');
      }
      if (onPostUpdate) onPostUpdate();
    } catch (error) {
      showError('Failed to update like');
      console.error('Error toggling like:', error);
    } finally {
      setLikeLoading(false);
    }
  };

  const handleUserClick = (e) => {
    e.stopPropagation();
    navigate(`/profile/${post.userId}`);
  };

  // Get user name from post
  const getUserName = () => {
    return post.userName || post.name || `User ${post.userId}`;
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors cursor-pointer"
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <Avatar 
          user={{ 
            name: getUserName(),
            id: post.userId 
          }} 
          size="md"
          onClick={handleUserClick}
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span 
                onClick={handleUserClick}
                className="font-semibold text-gray-900 dark:text-white hover:underline cursor-pointer"
              >
                {getUserName()}
              </span>
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                · {post.createdAt ? formatDate(post.createdAt) : 'Just now'}
              </span>
            </div>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <MoreVertical size={16} className="text-gray-500" />
            </button>
          </div>

          {/* Post Content */}
          <p className="text-gray-900 dark:text-white mb-3 whitespace-pre-wrap break-words">
            {post.message}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-6">
            {/* Like Button */}
            <button
              onClick={handleLike}
              disabled={likeLoading}
              className={`
                flex items-center gap-2 group
                ${isLiked ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}
              `}
            >
              <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition-colors">
                <Heart 
                  size={18}
                  className={`group-hover:text-red-500 transition-colors ${isLiked ? 'fill-current' : ''} ${likeLoading ? 'animate-pulse' : ''}`}
                />
              </div>
              {likeCount > 0 && (
                <span className="text-sm font-medium">{likeCount}</span>
              )}
            </button>

            {/* Retweet Button */}
            <button
              onClick={handleRetweet}
              disabled={loading}
              className={`
                flex items-center gap-2 group
                ${isRetweeted ? 'text-green-500' : 'text-gray-500 dark:text-gray-400'}
              `}
            >
              <div className="p-2 rounded-full group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition-colors">
                <Repeat2 
                  size={18}
                  className={`group-hover:text-green-500 transition-colors ${loading ? 'animate-spin' : ''}`}
                />
              </div>
              {retweetCount > 0 && (
                <span className="text-sm font-medium">{retweetCount}</span>
              )}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;