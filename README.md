# 📝 Full-Stack To-Do Application

A modern, full-stack to-do application built with Next.js (frontend) and Express.js (backend), featuring a beautiful dark theme UI and complete CRUD functionality.

![To-Do App](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Frontend](https://img.shields.io/badge/Frontend-Next.js%2015-black)
![Backend](https://img.shields.io/badge/Backend-Express.js-green)
![Database](https://img.shields.io/badge/Database-MongoDB-brightgreen)

## ✨ Features

- 📝 **Add New Todos** - Create tasks with ease
- ✅ **Mark Complete/Incomplete** - Toggle task completion status
- ✏️ **Edit Todos** - Modify task text inline
- 🗑️ **Delete Individual Todos** - Remove specific tasks
- 🔍 **Filter Todos** - View All, Completed, or Incomplete tasks
- 🧹 **Clear All Todos** - Remove all tasks at once
- 🌙 **Dark Theme UI** - Beautiful, modern interface
- 📱 **Responsive Design** - Works on all device sizes
- 🔔 **Real-time Notifications** - Instant feedback for actions
- 💾 **Persistent Storage** - Data saved to MongoDB

## 🏗️ Architecture

```
📦 1-To-Do-App/
├── 🖥️ client/                 # Next.js Frontend Application
│   ├── 📁 src/app/
│   │   ├── 🧩 components/     # React Components
│   │   │   ├── TodoForm.tsx   # Add new todo form
│   │   │   ├── TodoItem.tsx   # Individual todo item
│   │   │   └── TodoList.tsx   # Todo list with filters
│   │   ├── 📚 lib/
│   │   │   └── api.ts         # API utility functions
│   │   ├── 🎨 globals.css     # Tailwind CSS styles
│   │   ├── layout.tsx         # App layout
│   │   └── page.tsx           # Main page component
│   ├── 📋 package.json        # Frontend dependencies
│   └── ⚙️ configuration files
│
├── 🔧 server/                 # Express.js Backend API
│   ├── 📊 models/
│   │   └── Todo.js           # MongoDB schema
│   ├── 🛣️ routes/
│   │   └── todosRouter.js    # API endpoints
│   ├── 🚀 index.js           # Server entry point
│   ├── 📋 package.json       # Backend dependencies
│   └── 🔐 .env               # Environment variables
│
├── 📖 README.md              # This file
└── 🚫 .gitignore             # Git ignore rules
```

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (Dark Theme)
- **HTTP Client**: Axios
- **Notifications**: react-hot-toast
- **Build Tool**: Turbopack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment**: dotenv
- **CORS**: Enabled for cross-origin requests

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd 1-To-Do-App
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create `.env` file in the `server` directory:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp?retryWrites=true&w=majority
PORT=4853
```

Start the backend server:
```bash
npm run dev
```
🟢 Backend will run on `http://localhost:4853`

### 3. Setup Frontend
```bash
cd ../client
npm install
```

Create `.env.local` file in the `client` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:4853/api
```

Start the frontend development server:
```bash
npm run dev
```
🟢 Frontend will run on `http://localhost:3000`

### 4. Open the Application
Navigate to `http://localhost:3000` in your browser and start managing your todos!

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/todos` | Fetch all todos |
| `GET` | `/api/todos/filter?completed=true/false` | Filter todos by completion status |
| `POST` | `/api/todos` | Create a new todo |
| `PUT` | `/api/todos/:id` | Update a specific todo |
| `DELETE` | `/api/todos/:id` | Delete a specific todo |
| `DELETE` | `/api/todos` | Clear all todos |

### Example API Usage

**Create a new todo:**
```bash
curl -X POST http://localhost:4853/api/todos \
  -H "Content-Type: application/json" \
  -d '{"text": "Learn Next.js"}'
```

**Filter completed todos:**
```bash
curl http://localhost:4853/api/todos/filter?completed=true
```


## 🔧 Development

### Backend Development
```bash
cd server
npm run dev  # Starts with nodemon for auto-reload
```

### Frontend Development
```bash
cd client
npm run dev  # Starts Next.js dev server with Turbopack
```

### Building for Production

**Frontend:**
```bash
cd client
npm run build
npm start
```

**Backend:**
```bash
cd server
npm start
```

## 📁 Environment Variables

### Backend (.env)
```env
MONGO_URI=your_mongodb_connection_string
PORT=4853
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4853/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ by Jaiveer

---

⭐ **Star this repository if you found it helpful!**
