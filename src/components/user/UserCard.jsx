import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';
import { useNotification } from '../../context/NotificationContext';
import Avatar from '../common/Avatar';
import Button from '../common/Button';

const UserCard = ({ user, isFollowing: initialIsFollowing, onFollowChange }) => {
  const { currentUser } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [loading, setLoading] = useState(false);

  const isCurrentUser = currentUser?.id === user.id;

  const handleFollowToggle = async (e) => {
    e.stopPropagation();
    if (!currentUser) return;

    setLoading(true);
    try {
      if (isFollowing) {
        // TODO: Call backend unfollow endpoint
        await userService.unfollowUser(currentUser.id, user.id);
        setIsFollowing(false);
        showSuccess(`Unfollowed ${user.displayName}`);
      } else {
        // TODO: Call backend follow endpoint
        await userService.followUser(currentUser.id, user.id);
        setIsFollowing(true);
        showSuccess(`Following ${user.displayName}`);
      }
      if (onFollowChange) onFollowChange();
    } catch (error) {
      showError('Failed to update follow status');
      console.error('Error toggling follow:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = () => {
    navigate(`/profile/${user.id}`);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white dark:bg-gray-800 p-3 sm:p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 transition-all cursor-pointer"
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <Avatar user={user} size="lg" />
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white truncate">
            {user.name || user.displayName || `User ${user.id}`}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm truncate">
            @{user.username || (user.name || '').toLowerCase().replace(/\s+/g, '') || `user${user.id}`}
          </p>
          <div className="flex items-center gap-3 sm:gap-4 mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            <span>
              <strong className="text-gray-900 dark:text-white">{user.followerIds?.length || user.followers?.length || 0}</strong> Followers
            </span>
            <span>
              <strong className="text-gray-900 dark:text-white">{user.followingIds?.length || user.following?.length || 0}</strong> Following
            </span>
          </div>
        </div>

        {!isCurrentUser && (
          <Button
            variant={isFollowing ? 'secondary' : 'primary'}
            size="sm"
            onClick={handleFollowToggle}
            loading={loading}
            className="flex-shrink-0"
          >
            {isFollowing ? 'Unfollow' : 'Follow'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default UserCard;