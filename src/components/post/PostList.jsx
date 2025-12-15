import React from 'react';
import PostCard from './PostCard';
import LoadingSpinner from '../common/LoadingSpinner';

const PostList = ({ posts, loading, emptyMessage = 'No posts yet', onPostUpdate }) => {
  if (loading) {
    return <LoadingSpinner size="lg" text="Loading posts..." />;
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 dark:text-gray-600 mb-2">
          <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  // Sort posts by createdAt (newest first), then by ID for stability
  const sortedPosts = [...posts].sort((a, b) => {
    // Primary sort: by createdAt (newest first)
    if (a.createdAt && b.createdAt) {
      const dateDiff = new Date(b.createdAt) - new Date(a.createdAt);
      if (dateDiff !== 0) return dateDiff;
    } else if (!a.createdAt && b.createdAt) return 1;
    else if (a.createdAt && !b.createdAt) return -1;
    // Secondary sort: by ID (higher ID = newer) for stability
    return (b.id || 0) - (a.id || 0);
  });

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      {sortedPosts.map((post) => (
        <PostCard 
          key={post.id} 
          post={post} 
          onPostUpdate={onPostUpdate}
        />
      ))}
    </div>
  );
};

export default PostList;