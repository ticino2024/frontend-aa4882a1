# TaskMaster - Quick Start Guide

## 🚀 Get Started in 3 Minutes

### Prerequisites
- Node.js 18+ installed
- npm or yarn
- A code editor (VS Code recommended)

### Method 1: Local Development (Recommended for Development)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   - Navigate to http://localhost:3000
   - The app will hot-reload as you make changes

4. **Start building!**
   - Create an account (Signup page)
   - Login with your credentials
   - Explore the dashboard, projects, and kanban board

### Method 2: Docker (Recommended for Production)

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Access the application**
   - Navigate to http://localhost:3000

3. **View logs (optional)**
   ```bash
   docker-compose logs -f frontend
   ```

4. **Stop the application**
   ```bash
   docker-compose down
   ```

## ⚙️ Configuration

### Environment Variables

Edit `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_WS_URL=ws://localhost:8000/ws
VITE_APP_NAME=TaskMaster
```

**Important**: Make sure your backend API is running on the specified URL.

## 🧪 Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 🏗️ Building for Production

1. **Create production build**
   ```bash
   npm run build
   ```

2. **Preview production build locally**
   ```bash
   npm run preview
   ```

3. **Deploy the `dist` folder**
   - Upload to any static hosting service
   - Or use the Docker image

## 📂 Project Structure (Key Files)

```
src/
├── pages/          # All page components
├── components/     # Reusable UI components
├── services/       # API service layer
├── store/          # Zustand state stores
├── types/          # TypeScript definitions
└── utils/          # Helper functions
```

## 🎯 Key Features to Try

1. **Authentication**
   - Sign up: Create a new account
   - Login: Use your credentials

2. **Projects**
   - Create a new project
   - View project details
   - Delete projects

3. **Kanban Board**
   - Open a project's board
   - Create tasks
   - Drag tasks between columns
   - Set priorities and due dates

4. **Tasks**
   - View all tasks
   - Filter by project/status
   - Track deadlines

5. **Notifications**
   - View notifications
   - Mark as read
   - Delete notifications

## 🐛 Troubleshooting

### Port already in use
```bash
# Change port in vite.config.ts
server: {
  port: 3001, // Use different port
}
```

### Dependencies issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear cache and rebuild
rm -rf dist node_modules/.vite
npm run build
```

### Docker issues
```bash
# Rebuild without cache
docker-compose build --no-cache
docker-compose up -d
```

## 🔗 API Requirements

The frontend expects the backend API to be running with these endpoints:

**Auth**
- POST `/api/auth/login`
- POST `/api/auth/register`
- GET `/api/auth/me`

**Projects**
- GET `/api/projects`
- POST `/api/projects`
- GET `/api/projects/:id`
- PUT `/api/projects/:id`
- DELETE `/api/projects/:id`

**Tasks**
- GET `/api/tasks`
- POST `/api/tasks`
- PUT `/api/tasks/:id`
- PATCH `/api/tasks/:id/status`
- DELETE `/api/tasks/:id`

**Notifications**
- GET `/api/notifications`
- PATCH `/api/notifications/:id/read`
- POST `/api/notifications/read-all`

**Dashboard**
- GET `/api/dashboard/stats`

## 📚 Learn More

- [Full Documentation](README.md)
- [Implementation Details](IMPLEMENTATION_SUMMARY.md)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [React Query](https://tanstack.com/query)

## 🎉 You're Ready!

The application is fully functional and ready to use. Start exploring and building amazing task management features!

**Happy coding! 🚀**
