import React, { useState } from 'react';
import { X, Image as ImageIcon, Smile } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { postService } from '../../services/postService';
import { useNotification } from '../../context/NotificationContext';
import { MAX_POST_LENGTH } from '../../utils/constants';
import Avatar from '../common/Avatar';
import Button from '../common/Button';

const PostForm = ({ onClose, onPostCreated }) => {
  const { currentUser } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const remainingChars = MAX_POST_LENGTH - message.length;
  const isValid = message.trim().length > 0 && remainingChars >= 0;

  const handleSubmit = async () => {
    if (!isValid) return;

    setLoading(true);
    try {
      await postService.createPost(currentUser.id, message);
      showSuccess('Post created successfully!');
      setMessage('');
      if (onPostCreated) onPostCreated();
      if (onClose) onClose();
    } catch (error) {
      showError('Failed to create post');
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800">
      {/* Header - Desktop */}
      <div className="hidden md:flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Create Post
        </h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex gap-3">
          <Avatar user={currentUser} size="md" />
          
          <div className="flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What's happening?"
              className="w-full min-h-[120px] text-lg bg-transparent border-none outline-none resize-none text-gray-900 dark:text-white placeholder-gray-500"
              autoFocus
              maxLength={MAX_POST_LENGTH}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-primary-500">
              <ImageIcon size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-primary-500">
              <Smile size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Character Counter */}
            <span 
              className={`text-sm font-medium ${
                remainingChars < 0 
                  ? 'text-red-500' 
                  : remainingChars < 20 
                  ? 'text-yellow-500' 
                  : 'text-gray-500'
              }`}
            >
              {remainingChars}
            </span>

            {/* Post Button */}
            <Button
              onClick={handleSubmit}
              disabled={!isValid || loading}
              loading={loading}
            >
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostForm;