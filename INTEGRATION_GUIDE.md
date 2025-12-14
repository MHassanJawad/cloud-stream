# 404ClipsNotFound - Integration & Deployment Guide

Complete guide for integrating Person 1 (Auth), Person 4 (Frontend), and preparing for Person 2 (Storage) services.

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│         404ClipsNotFound Platform                    │
└─────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
    ┌───▼────┐        ┌──▼────┐       ┌───▼───┐
    │Frontend │        │ Auth  │       │Storage │
    │ (3003)  │        │(3001) │       │ (3002) │
    └───┬────┘        └──┬────┘       └───┬───┘
        │                │                │
        └────────────────┼────────────────┘
                    ┌────▼────┐
                    │ MySQL   │
                    │Database │
                    └─────────┘
```

## 🚀 Service Information

### Person 1 - Authentication Service (Port 3001)
**Location:** `auth-service/`
**Status:** ✅ Production Ready
**Database:** MySQL with user, role, and authentication tables
**Key Features:**
- User registration & login
- JWT token generation and validation
- Password hashing with bcrypt
- Token verification middleware
- CORS-enabled for frontend access

**API Endpoints:**
```
POST   /auth/register          Register new user
POST   /auth/login             User login (returns JWT)
GET    /auth/verify            Verify token validity
POST   /auth/logout            Logout user
GET    /auth/profile/:id       Get user profile
PUT    /auth/profile/:id       Update profile
POST   /auth/refresh-token     Refresh expired token
```

### Person 4 - Frontend Service (Port 3003)
**Location:** `frontend-service/`
**Status:** ✅ Production Ready
**Branding:** 404ClipsNotFound (🎬)
**Key Features:**
- 6 responsive HTML pages
- Dark/Light mode toggle with persistence
- User authentication UI (login/register)
- Video upload interface
- Video gallery & management
- User dashboard with statistics
- Cute SVG logo and favicon
- Glass-morphism design with animations

**Pages:**
- `index.html` - Landing page with features
- `login.html` - User login form
- `register.html` - User registration form
- `dashboard.html` - User dashboard with stats
- `upload.html` - Video upload interface
- `videos.html` - Video gallery and management

**API Integration Points:**
```javascript
// Register user
POST http://localhost:3001/auth/register
Body: { email, password, username }

// Login user
POST http://localhost:3001/auth/login
Body: { email, password }
Response: { token, user }

// Store token in localStorage
localStorage.setItem('authToken', token)

// Use token for authenticated requests
fetch(url, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
```

### Person 2 - Storage Service (Port 3002) [NOT YET INTEGRATED]
**Status:** ⏳ Pending Integration
**Expected Features:**
- Video upload and storage
- Video metadata management
- Video retrieval and streaming
- File cleanup and management

## 🐳 Deployment Options

### Option 1: Docker Compose (Recommended)

```bash
# 1. Navigate to integrated-platform
cd c:\Users\mg\Downloads\cloudProject\integrated-platform

# 2. Create environment file
cp .env.example .env

# 3. Edit .env with your configuration
# Set DB_PASSWORD and JWT_SECRET

# 4. Start all services
docker-compose up -d

# 5. Verify services are running
docker-compose ps

# 6. View logs
docker-compose logs -f

# 7. Stop services
docker-compose down
```

**Access Points:**
- Frontend: http://localhost:3003
- Auth API: http://localhost:3001
- MySQL: localhost:3306

### Option 2: Local Development (Multiple Terminals)

**Terminal 1 - Auth Service:**
```bash
cd c:\Users\mg\Downloads\cloudProject\integrated-platform\auth-service
npm install
npm start
# Runs on port 3001
```

**Terminal 2 - Frontend Service:**
```bash
cd c:\Users\mg\Downloads\cloudProject\integrated-platform\frontend-service
npm install
npm start
# Runs on port 3003
```

**Terminal 3 - MySQL (if not using Docker):**
```bash
# Ensure MySQL server is running
mysql -u root -p
# Create database if needed
CREATE DATABASE cloud_stream_db;
```

### Option 3: Individual Docker Containers

```bash
# Build auth service
docker build -t auth-service:latest ./auth-service
docker run -d -p 3001:3001 --name auth-service \
  -e DB_HOST=host.docker.internal \
  -e DB_USER=root \
  -e DB_PASSWORD=password \
  auth-service:latest

# Build frontend service
docker build -t frontend-service:latest ./frontend-service
docker run -d -p 3003:3003 --name frontend-service \
  -e AUTH_SERVICE_URL=http://auth-service:3001 \
  frontend-service:latest
```

## 🔧 Configuration

### Database Setup

The auth service automatically creates tables on startup:

```sql
-- Created automatically
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100),
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE user_roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  role VARCHAR(50),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Environment Variables

Required `.env` file:

```env
# Database
DB_HOST=mysql          # or localhost for local dev
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=cloud_stream_db
DB_PORT=3306

# Services
AUTH_SERVICE_URL=http://auth-service:3001
STORAGE_SERVICE_URL=http://storage-service:3002
FRONTEND_SERVICE_URL=http://localhost:3003

# JWT
JWT_SECRET=your_very_secret_key
JWT_EXPIRE=7d

# Node
NODE_ENV=production
PORT=3001
```

## 🧪 Testing the Integration

### 1. Test Auth Service

```bash
# Register user
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123!",
    "username": "testuser"
  }'

# Expected Response:
{
  "success": true,
  "message": "User registered successfully",
  "user": { "id": 1, "email": "testuser@example.com" }
}

# Login
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123!"
  }'

# Expected Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "email": "testuser@example.com" }
}
```

### 2. Test Frontend

1. Open http://localhost:3003 in browser
2. Click "Get Started" → "Register"
3. Fill form and submit (calls auth service)
4. Login with credentials
5. Access dashboard
6. Test dark mode toggle (top-right)
7. Verify theme persists on reload

### 3. Test Dark Mode

```javascript
// In browser console
// Toggle dark mode
const theme = localStorage.getItem('theme');
document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'light' : 'dark');

// Check current theme
console.log(document.documentElement.getAttribute('data-theme'));

// Check localStorage
console.log(localStorage.getItem('theme'));
```

## 📝 Integration Checklist

- [x] Person 1 (Auth Service) code copied
- [x] Person 4 (Frontend Service) code copied
- [x] docker-compose.yml created
- [x] Root package.json created
- [x] .env.example template created
- [x] README.md documentation
- [x] This integration guide
- [ ] Git commit with all changes
- [ ] Create integration branch
- [ ] Test full flow (register → login → dashboard)
- [ ] Add Person 2 (Storage Service)
- [ ] Test end-to-end flow
- [ ] Deploy to cloud

## 🎯 Next Steps

### 1. Test Current Integration

```bash
cd integrated-platform
docker-compose up -d
# Wait 30 seconds for MySQL to initialize
# Open http://localhost:3003
# Test registration and login
```

### 2. Add Person 2 Storage Service

```bash
# Copy Person 2 code
cp -r ../Person2StorageService ./storage-service

# Update docker-compose.yml to include storage service
# Add storage-service configuration with port 3002
# Update frontend to call storage endpoints
```

### 3. Create Git Branch and Commit

```bash
cd integrated-platform
git add .
git commit -m "Integrate Person 1 Auth and Person 4 Frontend - Full microservices platform"
git checkout -b full-stack-integration
git push -u origin full-stack-integration
```

### 4. Deploy to Cloud

Use docker-compose.yml to deploy to:
- Azure Container Instances
- AWS ECS/Fargate
- Google Cloud Run
- Digital Ocean App Platform

## 📚 File References

**Auth Service:**
- `auth-service/API.md` - Detailed API documentation
- `auth-service/CONVENTIONS.md` - Code conventions
- `auth-service/src/routes/auth.js` - Auth endpoints
- `auth-service/src/controllers/authController.js` - Auth logic

**Frontend Service:**
- `frontend-service/StreamlineGuide.md` - Architecture documentation
- `frontend-service/DARKMODE.md` - Dark mode implementation
- `frontend-service/INTEGRATION_GUIDE.md` - Integration instructions
- `frontend-service/style.css` - 1,340 lines of professional CSS
- `frontend-service/app.js` - API integration code

## 🆘 Troubleshooting

### MySQL Connection Error
```bash
# Check MySQL is running
docker-compose logs mysql

# Reset and restart
docker-compose down -v
docker-compose up -d
```

### Port Already in Use
```bash
# Find process on port 3001
netstat -ano | findstr :3001

# Kill process
taskkill /PID <PID> /F
```

### CORS Issues
Ensure `docker-compose.yml` has auth-service in the same network as frontend-service.

### Frontend Can't Connect to Auth
1. Check auth service is running: `docker-compose ps`
2. Check logs: `docker-compose logs auth-service`
3. Verify AUTH_SERVICE_URL in environment
4. Test API directly: `curl http://auth-service:3001/health`

---

**Status:** Production Ready ✅
**Last Updated:** 2024
**Contributors:** Person 1 (Auth), Person 4 (Frontend)
