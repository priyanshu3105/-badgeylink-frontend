React-based frontend application for BadgeyLink social media platform.


### Prerequisites
- Node.js 16.x or higher
- npm 7.x or higher (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/badgeylink-frontend.git
   cd badgeylink-frontend
   ```

2. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Access the application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser
   - The app will automatically reload if you change any source files


### Running on Network (Multi-Device Access)

To access the app from multiple devices on your local network:

1. **Start with network access**
   ```bash
   npm run start:network
   ```

2. **Find your IP address**
   ```bash
   # Mac/Linux
   ipconfig getifaddr en0
   
   # Windows
   ipconfig
   ```

3. **Access from other devices**
   - Laptop: `http://localhost:3000`
   - Phone: `http://YOUR_IP:3000`

   ### Available Scripts

- `npm start` - Start development server (localhost only)
- `npm run start:network` - Start with network access (for multi-device)
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

### Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── common/      # Common components (Button, Card, Modal)
│   │   ├── layout/      # Layout components (Navbar)
│   │   └── post/        # Post-related components
│   ├── context/         # React Context (Auth, Theme, Notifications)
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── services/        # API service layer
│   ├── utils/           # Utility functions and constants
│   ├── App.jsx          # Main app component
│   └── index.js         # Entry point
├── package.json
└── tailwind.config.js
```

### Features

- ✅ User Authentication & Selection
- ✅ Create and View Badges (Posts)
- ✅ Like and Rebadge (Retweet) functionality
- ✅ User Profiles
- ✅ Follow/Unfollow Users
- ✅ Real-time Notifications
- ✅ Dark Mode Support
- ✅ Responsive Design (Mobile & Desktop)
- ✅ Auto-refresh Feed (3 seconds)

### API Configuration

The frontend automatically detects the API URL:
- If accessed via `localhost` → uses `http://localhost:8080`
- If accessed via network IP → uses `http://YOUR_IP:8080`

You can also set a custom API URL via environment variable:
```bash
REACT_APP_API_URL=http://your-api-url:8080 npm start
```

### Technologies Used

- React 19.x
- React Router DOM 7.x
- Axios (HTTP client)
- Tailwind CSS (Styling)
- Lucide React (Icons)
- Context API (State Management)

### Key Components

- **AuthContext**: Manages user authentication state
- **ThemeContext**: Handles dark/light mode
- **NotificationContext**: Manages toast notifications
- **PostService**: Handles all post-related API calls
- **UserService**: Handles user-related API calls

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
REACT_APP_API_URL=http://localhost:8080
```

### Troubleshooting

**Port 3000 already in use?**
```bash
# Use a different port
PORT=3001 npm start
```

**Can't connect to backend?**
- Make sure backend is running on port 8080
- Check CORS configuration in backend
- Verify API_BASE_URL in `src/utils/constants.js`

**Network access not working?**
- Ensure both devices are on same Wi-Fi network
- Check firewall settings
- Verify backend has `server.address=0.0.0.0` in `application.properties`

## 📝 License

This project is private and proprietary.

## 👤 Author

Priyanshu Chatterjee

## 🙏 Acknowledgments

- React Team
- Tailwind CSS
- Lucide Icons
```