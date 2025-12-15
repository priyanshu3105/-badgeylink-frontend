// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { Calendar, ArrowLeft } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { userService } from '../services/userService';
// import { postService } from '../services/postService';
// import { useNotification } from '../context/NotificationContext';
// import Avatar from '../components/common/Avatar';
// import Button from '../components/common/Button';
// import Card from '../components/common/Card';
// import PostList from '../components/post/PostList';
// import LoadingSpinner from '../components/common/LoadingSpinner';
// import FollowButton from '../components/user/FollowButton';

// const ProfilePage = () => {
//   const { userId } = useParams();
//   const { currentUser } = useAuth();
//   const { showError } = useNotification();
//   const navigate = useNavigate();

//   const [user, setUser] = useState(null);
//   const [posts, setPosts] = useState([]);
//   const [followers, setFollowers] = useState([]);
//   const [following, setFollowing] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('posts');

//   const isOwnProfile = currentUser?.id === userId;
//   const isFollowing = currentUser?.following?.includes(userId);

//   useEffect(() => {
//     fetchProfileData();
//   }, [userId]);

//   const fetchProfileData = async () => {
//     setLoading(true);
//     try {
//       // TODO: Fetch data from backend
//       const [userData, userPosts, followersData, followingData] = await Promise.all([
//         userService.getUserById(userId),
//         postService.getPostsByUser(userId),
//         userService.getFollowers(userId),
//         userService.getFollowing(userId),
//       ]);

//       setUser(userData);
//       setPosts(userPosts);
//       setFollowers(followersData);
//       setFollowing(followingData);
//     } catch (error) {
//       showError('Failed to load profile');
//       console.error('Error fetching profile:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return <LoadingSpinner size="xl" text="Loading profile..." />;
//   }

//   if (!user) {
//     return (
//       <div className="text-center py-12">
//         <p className="text-gray-500 dark:text-gray-400">User not found</p>
//         <Button onClick={() => navigate(-1)} className="mt-4">
//           Go Back
//         </Button>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-2xl mx-auto">
//       {/* Header */}
//       <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 flex items-center gap-4">
//         <button
//           onClick={() => navigate(-1)}
//           className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
//         >
//           <ArrowLeft size={20} />
//         </button>
//         <div>
//           <h1 className="text-xl font-bold text-gray-900 dark:text-white">
//             {user.displayName}
//           </h1>
//           <p className="text-sm text-gray-500 dark:text-gray-400">
//             {posts.length} posts
//           </p>
//         </div>
//       </div>

//       {/* Profile Header */}
//       <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
//         {/* Cover Image (placeholder) */}
//         <div className="h-48 bg-gradient-to-r from-primary-400 to-primary-600" />

//         {/* Profile Info */}
//         <div className="px-4 pb-4">
//           <div className="flex items-end justify-between -mt-16 mb-4">
//             <Avatar user={user} size="xl" />
            
//             {isOwnProfile ? (
//               <Button variant="outline" size="sm">
//                 Edit Profile
//               </Button>
//             ) : (
//               <FollowButton
//                 userId={userId}
//                 isFollowing={isFollowing}
//                 onFollowChange={fetchProfileData}
//               />
//             )}
//           </div>

//           {/* User Info */}
//           <div className="mb-4">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//               {user.displayName}
//             </h2>
//             <p className="text-gray-500 dark:text-gray-400">
//               @{user.username}
//             </p>
//           </div>

//           {/* Bio (if available) */}
//           {user.bio && (
//             <p className="text-gray-900 dark:text-white mb-4">
//               {user.bio}
//             </p>
//           )}

//           {/* Join Date */}
//           <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-4">
//             <Calendar size={16} />
//             <span>Joined {new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
//           </div>

//           {/* Stats */}
//           <div className="flex items-center gap-6">
//             <button 
//               onClick={() => setActiveTab('following')}
//               className="hover:underline"
//             >
//               <span className="font-bold text-gray-900 dark:text-white">
//                 {following.length}
//               </span>
//               <span className="text-gray-500 dark:text-gray-400 ml-1">
//                 Following
//               </span>
//             </button>
//             <button 
//               onClick={() => setActiveTab('followers')}
//               className="hover:underline"
//             >
//               <span className="font-bold text-gray-900 dark:text-white">
//                 {followers.length}
//               </span>
//               <span className="text-gray-500 dark:text-gray-400 ml-1">
//                 Followers
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800">
//         <div className="flex">
//           <button
//             onClick={() => setActiveTab('posts')}
//             className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
//               activeTab === 'posts'
//                 ? 'text-primary-500'
//                 : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
//             }`}
//           >
//             Posts
//             {activeTab === 'posts' && (
//               <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab('followers')}
//             className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
//               activeTab === 'followers'
//                 ? 'text-primary-500'
//                 : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
//             }`}
//           >
//             Followers
//             {activeTab === 'followers' && (
//               <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab('following')}
//             className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
//               activeTab === 'following'
//                 ? 'text-primary-500'
//                 : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
//             }`}
//           >
//             Following
//             {activeTab === 'following' && (
//               <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Tab Content */}
//       <div>
//         {activeTab === 'posts' && (
//           <PostList 
//             posts={posts} 
//             loading={loading}
//             emptyMessage={`${isOwnProfile ? "You haven't" : `${user.displayName} hasn't`} posted anything yet`}
//             onPostUpdate={fetchProfileData}
//           />
//         )}

//         {activeTab === 'followers' && (
//           <div className="bg-white dark:bg-gray-800 p-4 space-y-3">
//             {followers.length === 0 ? (
//               <p className="text-center text-gray-500 dark:text-gray-400 py-8">
//                 No followers yet
//               </p>
//             ) : (
//               followers.map((follower) => (
//                 <div
//                   key={follower.id}
//                   onClick={() => navigate(`/profile/${follower.id}`)}
//                   className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
//                 >
//                   <Avatar user={follower} size="md" />
//                   <div className="flex-1">
//                     <p className="font-semibold text-gray-900 dark:text-white">
//                       {follower.displayName}
//                     </p>
//                     <p className="text-sm text-gray-500 dark:text-gray-400">
//                       @{follower.username}
//                     </p>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         )}

//         {activeTab === 'following' && (
//           <div className="bg-white dark:bg-gray-800 p-4 space-y-3">
//             {following.length === 0 ? (
//               <p className="text-center text-gray-500 dark:text-gray-400 py-8">
//                 Not following anyone yet
//               </p>
//             ) : (
//               following.map((followedUser) => (
//                 <div
//                   key={followedUser.id}
//                   onClick={() => navigate(`/profile/${followedUser.id}`)}
//                   className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
//                 >
//                   <Avatar user={followedUser} size="md" />
//                   <div className="flex-1">
//                     <p className="font-semibold text-gray-900 dark:text-white">
//                       {followedUser.displayName}
//                     </p>
//                     <p className="text-sm text-gray-500 dark:text-gray-400">
//                       @{followedUser.username}
//                     </p>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { postService } from '../services/postService';
import { retweetService } from '../services/retweetService';
import { useNotification } from '../context/NotificationContext';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import PostList from '../components/post/PostList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import FollowButton from '../components/user/FollowButton';

const ProfilePage = () => {
  const { userId } = useParams();
  const { currentUser } = useAuth();
  const { showError } = useNotification();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [retweets, setRetweets] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('posts');

  useEffect(() => {
    fetchProfileData();
  }, [userId]);

  // Check if viewing own profile (handle both string and number IDs)
  const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
  const currentUserIdNumber = currentUser?.id ? (typeof currentUser.id === 'string' ? parseInt(currentUser.id, 10) : currentUser.id) : null;
  const isOwnProfile = currentUserIdNumber === userIdNumber;

  const fetchProfileData = async () => {
  setLoading(true);
  try {
    // Fetch user data
    const userData = await userService.getUserById(userIdNumber);
    
    // Fetch user's posts and retweets
    const [userPosts, retweets] = await Promise.all([
      postService.getPostsByUser(userIdNumber),
      retweetService.getRetweetsByUser(userIdNumber)
    ]);
    
    // Sort posts by createdAt (newest first), then by ID for stability
    const sortedPosts = Array.isArray(userPosts) ? [...userPosts].sort((a, b) => {
      // Primary sort: by createdAt (newest first)
      if (a.createdAt && b.createdAt) {
        const dateDiff = new Date(b.createdAt) - new Date(a.createdAt);
        if (dateDiff !== 0) return dateDiff;
      } else if (!a.createdAt && b.createdAt) return 1;
      else if (a.createdAt && !b.createdAt) return -1;
      // Secondary sort: by ID (higher ID = newer) for stability
      return (b.id || 0) - (a.id || 0);
    }) : [];
    
    // Sort retweets by retweetedAt (newest first)
    const sortedRetweets = Array.isArray(retweets) ? [...retweets].sort((a, b) => {
      if (!a.retweetedAt && !b.retweetedAt) return 0;
      if (!a.retweetedAt) return 1;
      if (!b.retweetedAt) return -1;
      return new Date(b.retweetedAt) - new Date(a.retweetedAt);
    }) : [];
    
    // Fetch followers and following
    const [followersData, followingData] = await Promise.all([
      userService.getFollowers(userIdNumber),
      userService.getFollowing(userIdNumber),
    ]);

    setUser(userData);
    setPosts(sortedPosts);
    setRetweets(sortedRetweets);
    setFollowers(followersData);
    setFollowing(followingData);
  } catch (error) {
    showError('Failed to load profile');
    console.error('Error fetching profile:', error);
  } finally {
    setLoading(false);
  }
};
//   const fetchProfileData = async () => {
//     setLoading(true);
//     try {
//       // Get user data
//       const userData = await userService.getUserById(userId);
//       setUser(userData);

//       // Get followers and following
//       const [followersData, followingData] = await Promise.all([
//         userService.getFollowers(userId),
//         userService.getFollowing(userId),
//       ]);

//       setFollowers(Array.isArray(followersData) ? followersData : []);
//       setFollowing(Array.isArray(followingData) ? followingData : []);

//       // For posts, we can only get the feed for current user
//       // Backend doesn't have endpoint to get posts by specific user
//       if (isOwnProfile) {
//         const feedPosts = await postService.getFeed(userId);
//         setPosts(Array.isArray(feedPosts) ? feedPosts : []);
//       } else {
//         setPosts([]);
//       }
//     } catch (error) {
//       console.error('Error fetching profile:', error);
//       // Don't show error, just set defaults
//       setFollowers([]);
//       setFollowing([]);
//       setPosts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

  // Check if current user is following this profile user
  // UserDto has followingIds as array of Long IDs
  const isFollowing = currentUser?.followingIds?.includes(userIdNumber) || false;

  if (loading) {
    return <LoadingSpinner size="xl" text="Loading profile..." />;
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">User not found</p>
        <Button onClick={() => navigate(-1)} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Header */}
      <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-3 sm:p-4 flex items-center gap-2 sm:gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            {user.name}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {posts.length} badges
          </p>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
        {/* Cover Image */}
        <div className="h-32 sm:h-48 bg-gradient-to-r from-primary-400 to-primary-600" />

        {/* Profile Info */}
        <div className="px-3 sm:px-4 pb-3 sm:pb-4">
          <div className="flex items-end justify-between -mt-12 sm:-mt-16 mb-3 sm:mb-4">
            <Avatar user={user} size="xl" />
            
            {!isOwnProfile && (
              <FollowButton
                userId={userId}
                isFollowing={isFollowing}
                onFollowChange={fetchProfileData}
              />
            )}
          </div>

          {/* User Info */}
          <div className="mb-3 sm:mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            {user.name}
            </h2>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
                @{user.name.toLowerCase().replace(/\s+/g, '')}
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 sm:gap-6 text-sm sm:text-base">
            <button 
              onClick={() => setActiveTab('following')}
              className="hover:underline"
            >
              <span className="font-bold text-gray-900 dark:text-white">
                {following.length}
              </span>
              <span className="text-gray-500 dark:text-gray-400 ml-1">
                Following
              </span>
            </button>
            <button 
              onClick={() => setActiveTab('followers')}
              className="hover:underline"
            >
              <span className="font-bold text-gray-900 dark:text-white">
                {followers.length}
              </span>
              <span className="text-gray-500 dark:text-gray-400 ml-1">
                Followers
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 overflow-x-auto">
        <div className="flex min-w-max">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 sm:py-4 px-4 sm:px-6 text-center text-sm sm:text-base font-semibold transition-colors relative whitespace-nowrap ${
              activeTab === 'posts'
                ? 'text-primary-500'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            Badges
            {activeTab === 'posts' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('retweets')}
            className={`flex-1 py-3 sm:py-4 px-4 sm:px-6 text-center text-sm sm:text-base font-semibold transition-colors relative whitespace-nowrap ${
              activeTab === 'retweets'
                ? 'text-primary-500'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            Rebadges
            {activeTab === 'retweets' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('followers')}
            className={`flex-1 py-3 sm:py-4 px-4 sm:px-6 text-center text-sm sm:text-base font-semibold transition-colors relative whitespace-nowrap ${
              activeTab === 'followers'
                ? 'text-primary-500'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            Followers
            {activeTab === 'followers' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('following')}
            className={`flex-1 py-3 sm:py-4 px-4 sm:px-6 text-center text-sm sm:text-base font-semibold transition-colors relative whitespace-nowrap ${
              activeTab === 'following'
                ? 'text-primary-500'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            Following
            {activeTab === 'following' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-full" />
            )}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'posts' && (
          <PostList 
            posts={posts} 
            loading={false}
            emptyMessage={isOwnProfile ? "You haven't created any badges yet" : `${user?.name || 'This user'} hasn't created any badges yet`}
            onPostUpdate={fetchProfileData}
          />
        )}

        {activeTab === 'retweets' && (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {retweets.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                  {isOwnProfile ? "You haven't rebadged anything yet" : `${user?.name || 'This user'} hasn't rebadged anything yet`}
                </p>
              </div>
            ) : (
              retweets.map((retweet) => (
                <div key={retweet.id} className="p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex gap-3">
                    <Avatar 
                      user={{ 
                        name: retweet.userName || 'User',
                        id: retweet.userId 
                      }} 
                      size="md"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {retweet.userName || 'User'}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">
                          rebadged
                        </span>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 border-l-4 border-primary-500">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                          Original by {retweet.originalPostAuthor}
                        </p>
                        <p className="text-gray-900 dark:text-white">
                          {retweet.originalPostMessage}
                        </p>
                      </div>
                      {retweet.retweetedAt && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          {new Date(retweet.retweetedAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'followers' && (
          <div className="bg-white dark:bg-gray-800 p-4 space-y-3">
            {followers.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No followers yet
              </p>
            ) : (
              followers.map((follower) => (
                <div
                  key={follower.id || follower}
                  onClick={() => navigate(`/profile/${follower.id || follower}`)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                >
                  <Avatar user={{ id: follower.id || follower, name: follower.name || `User ${follower}` }} size="md" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {follower.name || `User ${follower.id || follower}`}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      ID: {follower.id || follower}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'following' && (
          <div className="bg-white dark:bg-gray-800 p-4 space-y-3">
            {following.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                Not following anyone yet
              </p>
            ) : (
              following.map((followedUser) => (
                <div
                  key={followedUser.id || followedUser}
                  onClick={() => navigate(`/profile/${followedUser.id || followedUser}`)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                >
                  <Avatar user={{ id: followedUser.id || followedUser, name: followedUser.name || `User ${followedUser}` }} size="md" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {followedUser.name || `User ${followedUser.id || followedUser}`}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      ID: {followedUser.id || followedUser}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;