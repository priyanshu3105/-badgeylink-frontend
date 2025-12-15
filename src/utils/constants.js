// API Configuration
// Automatically detects network IP if accessing from network
// Falls back to localhost for local development
const getApiBaseUrl = () => {
  // Check if we have a network IP in environment variable
  const networkIP = process.env.REACT_APP_API_URL;
  if (networkIP) {
    return networkIP;
  }
  
  // Check if accessing from network IP (not localhost)
  const hostname = window.location.hostname;
  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    // If accessing via network IP, use same IP for API
    return `http://${hostname}:8080`;
  }
  
  // Default to localhost for local development
  return 'http://localhost:8080';
};

export const API_BASE_URL = getApiBaseUrl();

// App Constants
export const MAX_POST_LENGTH = 250;
export const POSTS_PER_PAGE = 20;
export const NOTIFICATION_DURATION = 5000;

// Local Storage Keys
export const STORAGE_KEYS = {
  CURRENT_USER: 'currentUser',
  THEME: 'theme',
};

// Feed refresh interval (in milliseconds)
export const FEED_REFRESH_INTERVAL = 3000; // 3 seconds