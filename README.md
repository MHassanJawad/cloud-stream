# 404ClipsNotFound - Full Stack Integration

Unified microservices platform for viral short video sharing with integrated authentication and frontend.

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 16+ (for local development)
- MySQL 8.0+

### Using Docker Compose (Recommended)

```bash
# Create .env file
cp .env.example .env

# Start all services
docker-compose up -d

# Services will be available at:
# - Frontend: http://localhost:3003
# - Auth API: http://localhost:3001
# - Database: localhost:3306
```

### Local Development Setup

#### Terminal 1 - Auth Service (Port 3001)
```bash
cd auth-service
cp .env.example .env
npm install
npm start
```

#### Terminal 2 - Frontend Service (Port 3003)
```bash
cd frontend-service
cp .env.example .env
npm install
npm start
```

## 📁 Project Structure

```
integrated-platform/
├── auth-service/              # Person 1 - User Authentication
│   ├── src/
│   │   ├── config/           # Database configuration
│   │   ├── controllers/      # Route handlers
│   │   ├── middleware/       # Auth/validation middleware
│   │   ├── models/           # Database models
│   │   └── routes/           # API endpoints
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
│
├── frontend-service/          # Person 4 - Frontend UI
│   ├── index.html            # Landing page
│   ├── login.html            # User login
│   ├── register.html         # User registration
│   ├── dashboard.html        # User dashboard
│   ├── upload.html           # Video upload
│   ├── videos.html           # Video gallery
│   ├── style.css             # All styling (1,340 lines)
│   ├── darkmode.js           # Dark mode toggle
│   ├── app.js                # API integration
│   ├── logo.svg              # Brand logo
│   ├── favicon.svg           # Browser icon
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml        # Multi-container orchestration
├── .env.example              # Environment template
└── README.md                 # This file
```

## 🔌 API Endpoints

### Authentication Service (Port 3001)
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/verify` - Token verification
- `POST /auth/logout` - User logout

### Frontend Service (Port 3003)
- `GET /` - Home page
- `GET /login` - Login page
- `GET /register` - Registration page
- `GET /dashboard` - User dashboard
- `GET /upload` - Upload page
- `GET /videos` - Videos gallery

## 🎨 Features

### Frontend (404ClipsNotFound Branding)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/Light mode toggle with persistence
- ✅ User authentication integration
- ✅ Video upload interface
- ✅ Video gallery and management
- ✅ User dashboard with stats
- ✅ Cute SVG logo and favicon
- ✅ Professional glass-morphism UI
- ✅ Smooth animations and transitions

### Authentication Service
- ✅ User registration & login
- ✅ JWT-based token management
- ✅ Password hashing (bcrypt)
- ✅ Token verification middleware
- ✅ Database persistence (MySQL)
- ✅ CORS support
- ✅ Error handling & validation

## 🌙 Dark Mode

The frontend features a fully functional dark/light mode toggle:
- System preference detection via `prefers-color-scheme`
- LocalStorage persistence of user choice
- 11 CSS variables for complete theme customization
- Explicit light and dark mode styling for all components

## 🔐 Environment Variables

Create `.env` file from `.env.example`:

```env
# Database
DB_HOST=mysql
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=cloud_stream_db

# Services
NODE_ENV=production
AUTH_SERVICE_URL=http://auth-service:3001
STORAGE_SERVICE_URL=http://storage-service:3002
FRONTEND_SERVICE_URL=http://localhost:3003

# Auth
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

## 🐳 Docker Deployment

### Build & Run Individual Services

```bash
# Auth Service
docker build -t auth-service:latest ./auth-service
docker run -p 3001:3001 --name auth-service auth-service:latest

# Frontend Service
docker build -t frontend-service:latest ./frontend-service
docker run -p 3003:3003 --name frontend-service frontend-service:latest
```

### Using Docker Compose (All Services)

```bash
# Start all services in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Remove volumes (reset database)
docker-compose down -v
```

## 🧪 Testing

### Auth Service API Testing
```bash
# Register
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Verify Token
curl -X GET http://localhost:3001/auth/verify \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Frontend Testing
```bash
# Test in browser
http://localhost:3003

# Login with test credentials
# Email: test@example.com
# Password: test123
```

## 📚 Documentation

- **INTEGRATION_GUIDE.md** - Detailed backend integration instructions
- **SETUP_INTEGRATION.md** - Deployment and troubleshooting
- **auth-service/API.md** - Authentication API documentation
- **frontend-service/StreamlineGuide.md** - Frontend architecture
- **frontend-service/DARKMODE.md** - Dark mode implementation details

## 🔗 Integration with Person 2 (Storage Service)

To add Person 2's storage/video management service:

1. Copy Person 2's service code to `storage-service/`
2. Update docker-compose.yml to include storage service on port 3002
3. Add storage service environment variables to `.env`
4. Update frontend API calls to use storage service endpoints
5. Add routes to frontend for video upload/retrieval

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Find process using port
netstat -ano | findstr :3001

# Kill process
taskkill /PID <PID> /F
```

### Database Connection Issues
```bash
# Check MySQL service
docker-compose logs mysql

# Reset database
docker-compose down -v
docker-compose up -d
```

### Module Not Found
```bash
# Reinstall dependencies in container
docker-compose down
docker-compose up --build
```

## 📝 License

This project is part of the cloud streaming platform. All rights reserved.

## 👥 Contributors

- **Person 1:** User Authentication Service
- **Person 2:** Storage & Video Management Service  
- **Person 3:** Analytics & Recommendations Engine
- **Person 4:** Frontend UI (404ClipsNotFound)

---

**Last Updated:** 2024
**Status:** Production Ready ✅
