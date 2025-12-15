import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { usePosts } from '../hooks/usePosts';
import PostList from '../components/post/PostList';
import PostForm from '../components/post/PostForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const HomePage = () => {
  const { posts, loading, refreshing, refresh, refetch } = usePosts('feed');
  const [showPostModal, setShowPostModal] = useState(false);

  const handlePostCreated = () => {
    refetch();
    setShowPostModal(false);
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-3 sm:p-4 flex items-center justify-between">
        <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
          Home
        </h1>
        <button
          onClick={refresh}
          disabled={refreshing}
          className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all ${
            refreshing ? 'animate-spin' : ''
          }`}
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Create Post - Desktop */}
      <div className="hidden md:block border-b border-gray-200 dark:border-gray-800 p-3 sm:p-4 bg-white dark:bg-gray-800">
        <button
          onClick={() => setShowPostModal(true)}
          className="w-full text-left p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-gray-500 dark:text-gray-400"
        >
          What's happening?
        </button>
      </div>

      {/* Posts Feed */}
      <PostList 
        posts={posts} 
        loading={loading}
        emptyMessage="No posts in your feed. Follow some users to see their posts!"
        onPostUpdate={refetch}
      />

      {/* Create Post Modal */}
      <Modal
        isOpen={showPostModal}
        onClose={() => setShowPostModal(false)}
        size="md"
      >
        <PostForm 
          onClose={() => setShowPostModal(false)}
          onPostCreated={handlePostCreated}
        />
      </Modal>
    </div>
  );
};

export default HomePage;