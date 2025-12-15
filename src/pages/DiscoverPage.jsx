import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { useNotification } from '../context/NotificationContext';
import UserList from '../components/user/UserList';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DiscoverPage = () => {
  const { currentUser } = useAuth();
  const { showError } = useNotification();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [searchQuery, users]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // TODO: Fetch data from backend
      const [allUsers, followingData] = await Promise.all([
        userService.getAllUsers(),
        currentUser ? userService.getFollowing(currentUser.id) : Promise.resolve([]),
      ]);

      // Filter out current user
      const otherUsers = allUsers.filter(u => u.id !== currentUser?.id);
      setUsers(otherUsers);
      setFilteredUsers(otherUsers);
      setFollowing(followingData);
    } catch (error) {
      showError('Failed to load users');
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    if (!searchQuery.trim()) {
      setFilteredUsers(users);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = users.filter(user => 
      (user.name || user.displayName || '').toLowerCase().includes(query) ||
      (user.username || user.name?.toLowerCase().replace(/\s+/g, '') || '').includes(query)
    );
    setFilteredUsers(filtered);
  };

  const followingIds = following.map(u => u.id);

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-3 sm:p-4">
        <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
          Discover People
        </h1>

        {/* Search Bar */}
        <div className="relative">
          <Search 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
            size={20} 
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="p-3 sm:p-4">
        {loading ? (
          <LoadingSpinner size="lg" text="Finding users..." />
        ) : (
          <>
            {searchQuery && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {filteredUsers.length} {filteredUsers.length === 1 ? 'result' : 'results'} for "{searchQuery}"
              </p>
            )}
            <UserList 
              users={filteredUsers}
              loading={false}
              followingIds={followingIds}
              onFollowChange={fetchUsers}
            />
          </>
        )}
      </div>

      {/* Suggestions Section */}
      {!searchQuery && !loading && (
        <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Suggested for you
          </h2>
          <UserList 
            users={filteredUsers.filter(u => !followingIds.includes(u.id)).slice(0, 5)}
            loading={false}
            followingIds={followingIds}
            onFollowChange={fetchUsers}
          />
        </div>
      )}
    </div>
  );
};

export default DiscoverPage;