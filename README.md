# TaskMaster - Collaborative Task Management Frontend

A modern, production-ready React + TypeScript frontend application for collaborative task management with real-time features, kanban boards, and team collaboration.

## ✨ Features

- **🔐 Authentication**: Secure login and signup with JWT tokens
- **📊 Dashboard**: Overview of projects, tasks, and recent activity
- **📁 Project Management**: Create, edit, and delete projects
- **📋 Kanban Board**: Drag-and-drop task management with status columns
- **✅ Task Management**: Create, assign, and track tasks with priorities and deadlines
- **👥 Team Collaboration**: Manage team members and permissions
- **🔔 Notifications**: Real-time notifications for updates and deadlines
- **📱 Responsive Design**: Mobile-first design that works on all devices
- **🎨 Modern UI**: Beautiful interface built with Tailwind CSS
- **⚡ Fast Performance**: Optimized with Vite and React Query
- **🧪 Tested**: Unit tests with Jest and React Testing Library

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Zustand** - Lightweight state management
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **React Beautiful DnD** - Drag and drop for kanban
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Toast notifications
- **Jest** - Testing framework
- **Docker** - Containerization

## 📋 Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (optional)
- Backend API running (default: http://localhost:8000)

## 🛠️ Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your API URL:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   VITE_WS_URL=ws://localhost:8000/ws
   VITE_APP_NAME=TaskMaster
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at http://localhost:3000

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```
   
   The app will be available at http://localhost:3000

2. **Or build Docker image manually**
   ```bash
   docker build -t taskmaster-frontend .
   docker run -p 3000:80 taskmaster-frontend
   ```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Lint code with ESLint

## 🏗️ Project Structure

```
src/
├── components/          # Reusable components
│   ├── ui/             # UI components (Button, Input, etc.)
│   ├── Layout.tsx      # Main layout with navigation
│   ├── ProtectedRoute.tsx
│   └── ErrorBoundary.tsx
├── pages/              # Page components
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Dashboard.tsx
│   ├── Projects.tsx
│   ├── KanbanBoard.tsx
│   ├── Tasks.tsx
│   ├── Team.tsx
│   └── Notifications.tsx
├── services/           # API services
│   ├── authService.ts
│   ├── projectService.ts
│   ├── taskService.ts
│   ├── notificationService.ts
│   └── dashboardService.ts
├── store/              # Zustand stores
│   ├── authStore.ts
│   └── notificationStore.ts
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   ├── cn.ts
│   └── date.ts
├── lib/                # Library configurations
│   ├── axios.ts
│   └── queryClient.ts
├── config/             # App configuration
│   └── env.ts
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🔑 Key Features Explained

### Authentication
- JWT token-based authentication
- Protected routes that redirect to login
- Persistent sessions with localStorage
- Automatic token refresh

### Kanban Board
- Drag-and-drop tasks between columns
- Real-time status updates
- Color-coded priorities
- Due date indicators

### Task Management
- Create tasks with rich descriptions
- Assign to team members
- Set priorities (low, medium, high, urgent)
- Add due dates and tags
- Track task status

### Notifications
- Real-time notifications
- Mark as read/unread
- Delete notifications
- Badge count in navigation

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on mobile
- Touch-friendly interactions
- Optimized for all screen sizes

## 🧪 Testing

Run tests with coverage:
```bash
npm test -- --coverage
```

## 🔧 Configuration

### Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL
- `VITE_WS_URL` - WebSocket URL for real-time features
- `VITE_APP_NAME` - Application name

### API Integration

The app expects the following API endpoints:

**Authentication**
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

**Projects**
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

**Tasks**
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task

**Notifications**
- `GET /api/notifications` - List notifications
- `PATCH /api/notifications/:id/read` - Mark as read
- `POST /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

**Dashboard**
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🚀 Deployment

### Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **The `dist` folder contains the production build**
   - Deploy to any static hosting service
   - Or use the Docker image

### Deployment Options

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy --prod`
- **AWS S3 + CloudFront**
- **Docker** (recommended for self-hosting)

### Environment-specific Builds

For production, update `.env.production`:
```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_WS_URL=wss://api.yourdomain.com/ws
```

## 🎨 Customization

### Theming

Edit `tailwind.config.js` to customize colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom color palette
      },
    },
  },
}
```

### Branding

Update the app name in `.env`:
```env
VITE_APP_NAME=YourAppName
```

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## 🙏 Acknowledgments

Built with modern web technologies and best practices:
- React team for the amazing framework
- Vercel for Vite
- All open-source contributors

---

**Happy coding! 🚀**
