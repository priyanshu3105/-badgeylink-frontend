import React from 'react';

const Avatar = ({ user, size = 'md', onClick }) => {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg',
    lg: 'w-16 h-16 text-2xl',
    xl: 'w-24 h-24 text-4xl'
  };

  const getInitials = (user) => {
    if (!user) return '?';
    
    // Your backend uses 'name', not 'displayName' or 'username'
    const name = user.name || user.displayName || user.username || 'User';
    
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const colors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
  ];

  const getColor = (user) => {
    if (!user) return colors[0];
    const name = user.name || user.displayName || user.username || user.id?.toString() || 'default';
    const index = name.toString().charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div
      onClick={onClick}
      className={`
        ${sizes[size]}
        ${getColor(user)}
        rounded-full flex items-center justify-center
        text-white font-bold flex-shrink-0
        ${onClick ? 'cursor-pointer hover:opacity-80' : ''}
        transition-opacity
      `}
    >
      {user?.avatar ? (
        <img 
          src={user.avatar} 
          alt={user.name || user.displayName || 'User'}
          className="w-full h-full rounded-full object-cover"
        />
      ) : (
        getInitials(user)
      )}
    </div>
  );
};

export default Avatar;