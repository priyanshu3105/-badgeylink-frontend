import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services/userService';
import { useNotification } from '../../context/NotificationContext';
import Button from '../common/Button';

const FollowButton = ({ userId, isFollowing: initialIsFollowing, onFollowChange, size = 'md' }) => {
  const { currentUser, updateUser } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [loading, setLoading] = useState(false);

  // Update state when prop changes
  useEffect(() => {
    setIsFollowing(initialIsFollowing);
  }, [initialIsFollowing]);

  const handleToggle = async (e) => {
    e.stopPropagation();
    if (!currentUser) return;

    setLoading(true);
    try {
      const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
      
      if (isFollowing) {
        await userService.unfollowUser(currentUser.id, userIdNumber);
        setIsFollowing(false);
        // Update currentUser's followingIds
        const updatedFollowingIds = (currentUser.followingIds || []).filter(id => id !== userIdNumber);
        updateUser({ followingIds: updatedFollowingIds });
        showSuccess('Unfollowed successfully');
      } else {
        await userService.followUser(currentUser.id, userIdNumber);
        setIsFollowing(true);
        // Update currentUser's followingIds
        const updatedFollowingIds = [...(currentUser.followingIds || []), userIdNumber];
        updateUser({ followingIds: updatedFollowingIds });
        showSuccess('Following successfully');
      }
      if (onFollowChange) onFollowChange();
    } catch (error) {
      showError('Failed to update follow status');
      console.error('Error toggling follow:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant={isFollowing ? 'secondary' : 'primary'}
      size={size}
      onClick={handleToggle}
      loading={loading}
    >
      {isFollowing ? 'Unfollow' : 'Follow'}
    </Button>
  );
};

export default FollowButton;