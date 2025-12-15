import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useUsers } from '../hooks/useUsers';
import { userService } from '../services/userService';
import { useNotification } from '../context/NotificationContext';
import Avatar from '../components/common/Avatar';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';

const SelectUserPage = () => {
  const { login } = useAuth();
  const { users, loading, refetch } = useUsers();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [creating, setCreating] = useState(false);

  const handleUserSelect = (user) => {
    console.log('🔐 Selected user from backend:', user);
    
    // Your backend returns: { id: Long, name: String, followingIds: [], followerIds: [] }
    // Make sure all data is available
    const userToLogin = {
      id: user.id,
      name: user.name,
      // Add these for compatibility with frontend components
      displayName: user.name,
      username: user.name.toLowerCase().replace(/\s+/g, ''),
      followingIds: user.followingIds || [],
      followerIds: user.followerIds || []
    };
    
    console.log('✅ Logging in user:', userToLogin);
    login(userToLogin);
    navigate('/');
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUserName.trim()) {
      showError('Please enter a name');
      return;
    }

    setCreating(true);
    try {
      const newUser = await userService.createUser(newUserName.trim());
      showSuccess(`User "${newUser.name}" created successfully!`);
      setNewUserName('');
      setShowCreateForm(false);
      // Refresh the users list
      if (refetch) {
        await refetch();
      }
      // Optionally auto-login the new user
      handleUserSelect(newUser);
    } catch (error) {
      showError('Failed to create user. Please try again.');
      console.error('Error creating user:', error);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="xl" text="Loading users..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
            BL
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to BadgeyLink
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Select a user to continue
          </p>
        </div>

        {/* Create User Form */}
        {showCreateForm && (
          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-white">Create New User</h3>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setNewUserName('');
                }}
                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white placeholder-gray-500"
                autoFocus
                disabled={creating}
              />
              <div className="flex gap-2">
                <Button
                  type="submit"
                  loading={creating}
                  disabled={!newUserName.trim() || creating}
                  className="flex-1"
                >
                  Create & Login
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowCreateForm(false);
                    setNewUserName('');
                  }}
                  disabled={creating}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Users List */}
        <div className="space-y-3">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => handleUserSelect(user)}
              className="w-full flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-xl transition-all hover:scale-105 hover:shadow-md"
            >
              <Avatar user={user} size="lg" />
              <div className="flex-1 text-left">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {user.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  ID: {user.id} • Following: {user.followingIds?.length || 0}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Empty State */}
        {users.length === 0 && !showCreateForm && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No users found. Create your first user to get started!
            </p>
            <Button
              onClick={() => setShowCreateForm(true)}
              className="mx-auto"
            >
              <Plus size={18} className="mr-2" />
              Create User
            </Button>
          </div>
        )}

        {/* Create User Button (when users exist) */}
        {users.length > 0 && !showCreateForm && (
          <div className="mt-4">
            <Button
              onClick={() => setShowCreateForm(true)}
              variant="outline"
              className="w-full"
            >
              <Plus size={18} className="mr-2" />
              Create New User
            </Button>
          </div>
        )}

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          No authentication required for demo purposes
        </p>
      </div>
    </div>
  );
};

export default SelectUserPage;