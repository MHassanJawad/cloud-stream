# ViewGeneratorServ - Short Video Streaming App Frontend

## Overview

**ViewGeneratorServ** is the frontend microservice for the Short Video Streaming application. It provides a modern, responsive web interface for users to authenticate, upload, manage, and stream short videos. The service is built with vanilla JavaScript, HTML5, and CSS3, and is deployed as a Node.js/Express microservice.

## Architecture

```
ViewGeneratorServ (Frontend - Port 3000)
    ↓
    ├─→ UserAccMgmtServ (Port 5001) - Authentication
    ├─→ VideoServ (Port 5003) - Video Management
    ├─→ StorageMgmtServ (Port 5002) - Storage Quota
    └─→ UsageMntrServ (Port 5004) - Usage Tracking
```

## Features

### 1. **User Authentication**
- User registration with email and password
- Secure login with JWT token generation
- Token-based session management using localStorage
- Automatic logout functionality

### 2. **Video Management**
- Upload videos (max 50MB per file)
- View list of uploaded videos
- Delete videos from storage
- Replace existing videos
- Display video metadata (upload date, file size)

### 3. **Storage Management**
- Monitor storage quota (50MB per user)
- Visual progress bars for storage usage
- Alerts when reaching 80% capacity
- Block uploads when 100% quota is reached

### 4. **Bandwidth Monitoring**
- Track daily bandwidth usage (100MB limit)
- Real-time usage display
- Daily usage reset at midnight
- Alerts when approaching daily limit

### 5. **Responsive UI**
- Mobile-friendly design
- Gradient modern UI with smooth animations
- Error handling and user feedback
- Professional styling with accessibility

## Project Structure

```
view-generator-serv/
├── index.html              # Landing page
├── login.html              # Login page
├── register.html           # Registration page
├── upload.html             # Video upload page
├── videos.html             # Video list page
├── dashboard.html          # User dashboard
├── style.css               # Global styling
├── app.js                  # JavaScript application logic
├── server.js               # Express server
├── package.json            # Node.js dependencies
├── Dockerfile              # Docker image definition
├── .dockerignore            # Docker ignore patterns
├── ARCHITECTURE.md         # System architecture documentation
├── REPORT.md              # Project report template
└── README.md              # This file
```

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- Docker (optional, for containerization)

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`

## Configuration

### API Configuration

The API endpoints are configured in `app.js`:

```javascript
const API_CONFIG = {
  AUTH_SERVICE: 'http://localhost:5001/api/auth',
  VIDEO_SERVICE: 'http://localhost:5003/api/videos',
  STORAGE_SERVICE: 'http://localhost:5002/api/storage',
  USAGE_SERVICE: 'http://localhost:5004/api/usage',
};
```

For production, use environment variables:
```bash
export AUTH_SERVICE_URL=https://auth.shortvid.com/api/auth
export VIDEO_SERVICE_URL=https://video.shortvid.com/api/videos
export STORAGE_SERVICE_URL=https://storage.shortvid.com/api/storage
export USAGE_SERVICE_URL=https://usage.shortvid.com/api/usage
```

## Pages Overview

### 1. **index.html** - Landing Page
- Hero section with call-to-action buttons
- Feature highlights
- Navigation to login/register
- Professional branding

### 2. **register.html** - Registration
- Email and password input
- Password confirmation
- Form validation
- Error messages

### 3. **login.html** - Login
- Email and password fields
- Remember me option (future)
- Link to registration

### 4. **dashboard.html** - User Dashboard
- Storage quota visualization
- Daily bandwidth tracking
- Quick action buttons
- User statistics
- Tips and information

### 5. **upload.html** - Video Upload
- File selection with drag & drop support
- Video title input
- File size validation
- Upload progress feedback

### 6. **videos.html** - Video List
- Grid of uploaded videos
- Video thumbnail preview
- Play, delete, and replace actions
- Metadata display (size, upload date)

## API Integration

### Authentication APIs

```javascript
// Register User
POST /api/auth/register
Body: { email: string, password: string }
Response: { success: boolean, message: string }

// Login User
POST /api/auth/login
Body: { email: string, password: string }
Response: { token: JWT, user_id: string }
```

### Video APIs

```javascript
// Upload Video
POST /api/videos/upload
Headers: { Authorization: "Bearer <JWT_TOKEN>" }
Body: FormData { video: File, title: string }
Response: { video_id: string, status: string }

// List Videos
GET /api/videos/list
Headers: { Authorization: "Bearer <JWT_TOKEN>" }
Response: [ { video_id, title, size, created_date } ]

// Delete Video
DELETE /api/videos/{video_id}
Headers: { Authorization: "Bearer <JWT_TOKEN>" }
Response: { success: boolean }
```

### Storage APIs

```javascript
// Get Storage Status
GET /api/storage/status
Headers: { Authorization: "Bearer <JWT_TOKEN>" }
Response: { used: number(MB), total: number(MB), percentage: number }
```

### Usage APIs

```javascript
// Get Daily Usage
GET /api/usage/daily
Headers: { Authorization: "Bearer <JWT_TOKEN>" }
Response: { used: number(MB), daily_limit: number(MB), percentage: number }
```

## Key JavaScript Functions

### Authentication
- `register()` - Handle user registration
- `login()` - Handle user login
- `logout()` - Clear session and redirect

### Video Management
- `uploadVideo()` - Upload video file with validation
- `deleteVideo(videoId)` - Delete specific video
- `replaceVideo(videoId)` - Replace video with new file

### Storage & Usage
- `loadStorageInfo()` - Fetch and display storage quota
- `loadUsageInfo()` - Fetch and display bandwidth usage
- `updateStorageDisplay(data)` - Update storage UI
- `updateUsageDisplay(data)` - Update usage UI

### Utilities
- `isLoggedIn()` - Check if user has valid token
- `getToken()` - Retrieve JWT token from localStorage
- `setToken(token)` - Store JWT token
- `validateEmail(email)` - Email format validation
- `showAlert(message, type)` - Display toast notifications

## Styling

### Color Scheme
- **Primary:** `#667eea` (Purple)
- **Secondary:** `#764ba2` (Dark Purple)
- **Success:** `#27ae60` (Green)
- **Danger:** `#e74c3c` (Red)
- **Warning:** `#f39c12` (Orange)
- **Background:** Gradient (Purple to Dark Purple)

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px
- Flexible grid layouts
- Touch-friendly buttons

## Docker Deployment

### Build Docker Image

```bash
docker build -t shortvid-frontend:latest .
```

### Run Docker Container

```bash
docker run -d \
  --name shortvid-frontend \
  -p 3000:3000 \
  -e AUTH_SERVICE_URL=http://auth-service:5001/api/auth \
  -e VIDEO_SERVICE_URL=http://video-service:5003/api/videos \
  shortvid-frontend:latest
```

### Push to Container Registry

```bash
docker tag shortvid-frontend:latest gcr.io/PROJECT_ID/shortvid-frontend:latest
docker push gcr.io/PROJECT_ID/shortvid-frontend:latest
```

## GKE Deployment

### Kubernetes Deployment Manifest

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: view-generator-serv
spec:
  replicas: 3
  selector:
    matchLabels:
      app: view-generator-serv
  template:
    metadata:
      labels:
        app: view-generator-serv
    spec:
      containers:
      - name: frontend
        image: gcr.io/PROJECT_ID/shortvid-frontend:latest
        ports:
        - containerPort: 3000
        env:
        - name: AUTH_SERVICE_URL
          value: "http://user-acct-mgmt:5001/api/auth"
        - name: VIDEO_SERVICE_URL
          value: "http://video-serv:5003/api/videos"
        - name: STORAGE_SERVICE_URL
          value: "http://storage-mgmt:5002/api/storage"
        - name: USAGE_SERVICE_URL
          value: "http://usage-mntr:5004/api/usage"
        livenessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 20
        readinessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 10
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "500m"

---
apiVersion: v1
kind: Service
metadata:
  name: view-generator-serv
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 3000
    protocol: TCP
  selector:
    app: view-generator-serv
```

## Development Workflow

### 1. **Local Testing**
```bash
npm start
# Visit http://localhost:3000
```

### 2. **Testing with Mock Data**
- All functions include mock API responses
- No backend required for UI testing
- Console logs show API calls

### 3. **Backend Integration**
- Replace mock responses with actual fetch calls
- Uncomment TODO sections in app.js
- Update API_CONFIG with real endpoints

### 4. **Deployment**
- Build Docker image
- Push to container registry
- Deploy to GKE
- Configure ingress and SSL

## Error Handling

### Form Validation
- Email format validation
- Password strength requirements
- File type and size validation
- Confirmation password matching

### User Feedback
- Toast notifications for success/error
- Inline error messages
- Loading states
- Disabled buttons during operations

## Performance Optimization

- **Lazy Loading:** Images and components load on demand
- **CSS Grid:** Modern layout without extra DOM elements
- **LocalStorage:** Session persistence without server requests
- **Minimal Dependencies:** Pure JavaScript, no heavy libraries
- **Responsive Images:** CSS media queries for different screen sizes

## Security Considerations

- JWT tokens stored in localStorage
- CORS enabled for microservices
- Form validation on client and server
- Secure password requirements
- HTTPS recommended for production
- Input sanitization for API calls

## Future Enhancements

1. **Video Streaming**
   - Implement HTML5 video player
   - Support multiple formats
   - Adaptive bitrate streaming

2. **Advanced Features**
   - Video thumbnails and previews
   - Video sharing and permissions
   - Comments and likes
   - Video recommendations

3. **Performance**
   - Service worker for offline support
   - Progressive Web App (PWA)
   - Video thumbnail caching

4. **Analytics**
   - User behavior tracking
   - Video view statistics
   - Performance monitoring

## Troubleshooting

### Issue: Blank page loading
- **Solution:** Check browser console for JavaScript errors
- Verify all files are properly linked
- Clear browser cache

### Issue: API calls failing
- **Solution:** Verify backend services are running
- Check API_CONFIG endpoints
- Verify CORS settings

### Issue: LocalStorage not working
- **Solution:** Check if cookies/storage is enabled
- Use browser DevTools to inspect
- Clear cache if needed

## Team Contribution

**Person 2 Responsibilities:**
- Frontend UI development ✅
- Architecture planning ✅
- Report structure ✅
- Integration with backend (when ready)
- Docker containerization (with DevOps team)
- Load testing UI responsiveness

## Support & Documentation

- **Architecture:** See `ARCHITECTURE.md`
- **Report:** See `REPORT.md`
- **API Specs:** Check function comments in `app.js`
- **Issues:** Report to team lead

## License

This project is proprietary software for educational purposes.

---

**Last Updated:** December 15, 2025
**Version:** 1.0.0
**Status:** Development Ready
