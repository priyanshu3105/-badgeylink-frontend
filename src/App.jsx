import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';

// Layout
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';

// Pages
import SelectUserPage from './pages/SelectUserPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import DiscoverPage from './pages/DiscoverPage';
import NotificationsPage from './pages/NotificationsPage';

// Components
import Toast from './components/common/Toast';
import Modal from './components/common/Modal';
import PostForm from './components/post/PostForm';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/select-user" replace />;
  }
  
  return children;
};

// Main Layout Component
const MainLayout = ({ children }) => {
  const [showPostModal, setShowPostModal] = useState(false);

  const handleCreatePost = () => {
    setShowPostModal(true);
  };

  const handlePostCreated = () => {
    setShowPostModal(false);
    // Optionally trigger a refresh of the feed
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar />
      <div className="container mx-auto flex gap-4 sm:gap-6 pt-4 sm:pt-6 px-2 sm:px-4 pb-20 lg:pb-6">
        {/* Left Sidebar - Desktop only */}
        <Sidebar onCreatePost={handleCreatePost} />
        {/* Main Content */}
    <main className="flex-1 min-w-0 max-w-full">
      {children}
    </main>

  </div>

  {/* Bottom Navigation - Mobile only */}
  <BottomNav onCreatePost={handleCreatePost} />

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

  {/* Toast Notifications */}
  <Toast />
</div>
);
};
// App Component
function App() {
return (
<BrowserRouter>
<ThemeProvider>
<AuthProvider>
<NotificationProvider>
<Routes>
{/* Public Route */}
<Route path="/select-user" element={<SelectUserPage />} />
{/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <HomePage />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:userId"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <ProfilePage />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/discover"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <DiscoverPage />
                </MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <MainLayout>
                  <NotificationsPage />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </NotificationProvider>
    </AuthProvider>
  </ThemeProvider>
</BrowserRouter>
);
}
export default App;