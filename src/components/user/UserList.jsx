import React from 'react';
import UserCard from './UserCard';
import LoadingSpinner from '../common/LoadingSpinner';

const UserList = ({ users, loading, followingIds = [], onFollowChange }) => {
  if (loading) {
    return <LoadingSpinner size="lg" text="Loading users..." />;
  }

  if (!users || users.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No users found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {users.map((user) => (
        <UserCard 
          key={user.id} 
          user={user} 
          isFollowing={followingIds.includes(user.id)}
          onFollowChange={onFollowChange}
        />
      ))}
    </div>
  );
};

export default UserList;