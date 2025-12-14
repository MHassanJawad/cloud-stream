# Quick Start Guide - ViewGeneratorServ Frontend

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies (1 minute)
```bash
cd view-generator-serv
npm install
```

### Step 2: Start the Server (30 seconds)
```bash
npm start
```

You should see:
```
Frontend (ViewGeneratorServ) running on port 3000
```

### Step 3: Open in Browser
Visit: **http://localhost:3000**

---

## 📱 Testing All Pages

### Navigation Menu
- **Home** → Landing page with features
- **Dashboard** → User stats and quick actions (after login)
- **Login** → Sign in with email/password
- **Upload** → Upload videos (after login)
- **Logout** → Sign out (appears after login)

### Test Login (Mock)
```
Email: test@example.com
Password: password123

✅ Login button redirects to dashboard
✅ Token stored in browser localStorage
```

### Test Features
1. **Register Page** - Try invalid email, short password
2. **Forms** - See real-time validation errors
3. **Dashboard** - View storage and bandwidth progress
4. **Alerts** - Operations show success/error toasts
5. **Mobile** - Resize browser to test responsive design

---

## 📝 File Explanations

| File | Purpose |
|------|---------|
| `index.html` | Landing page - first page users see |
| `dashboard.html` | Main user dashboard after login |
| `login.html` | Authentication page |
| `register.html` | User signup page |
| `upload.html` | Video upload interface |
| `videos.html` | Gallery of uploaded videos |
| `app.js` | All JavaScript logic and API calls |
| `style.css` | All styling (responsive design) |
| `server.js` | Express server configuration |
| `Dockerfile` | For deploying to cloud |

---

## 🔧 Customization

### Change Colors
Edit `style.css`:
```css
:root {
  --primary: #667eea;    /* Change this to your brand color */
}
```

### Change API Endpoints
Edit `app.js`:
```javascript
const API_CONFIG = {
  AUTH_SERVICE: 'http://your-auth-api:5001/api/auth',
  // ... other endpoints
};
```

### Add New Page
1. Create `newpage.html`
2. Add link in navbar
3. Add CSS styles to `style.css`
4. Add JavaScript in `app.js`

---

## 🐛 Troubleshooting

### Issue: "Port 3000 already in use"
```bash
# Find and kill process on port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: "Module not found"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: Blank page loading
- Check browser console for errors (F12)
- Verify all files are in the `view-generator-serv` folder
- Clear browser cache (Ctrl+Shift+Delete)

### Issue: API calls not working
- Backend services must be running on ports 5001-5004
- Or wait for backend team to provide real URLs
- Currently using mock data for testing

---

## 📊 Browser DevTools Tips

### To see API calls being made:
1. Open DevTools (F12)
2. Go to Console tab
3. Perform action (login, upload, etc.)
4. Look for `📤 Upload API Call:` logs
5. See what would be sent to backend

### To see stored token:
1. Open DevTools (F12)
2. Go to Application tab
3. Click Local Storage
4. Look for `jwt_token` value

### To test forms:
1. Try invalid email (abc@)
2. Try short password (123)
3. Leave fields empty
4. See error messages appear

---

## 🎯 What Works Without Backend

✅ All pages load and display correctly  
✅ Form validation works  
✅ Login/logout flow (mock)  
✅ Navigation and routing  
✅ Responsive design on mobile  
✅ Error messages and alerts  
✅ Storage/usage visualization  
✅ Console logging of API calls  

❌ Actual data not persisted (no backend)  
❌ Real authentication not performed  
❌ Real video upload not working  

---

## 🔗 Backend Integration (When Ready)

When backend services are ready, Person 2 will:

1. **Uncomment API calls** in `app.js`
2. **Update endpoints** in `API_CONFIG`
3. **Remove mock data** functions
4. **Test with real backend** services
5. **Deploy to GKE** with Person 5

All the code structure is already in place!

---

## 📚 Documentation Files

- **README.md** - Comprehensive project documentation
- **ARCHITECTURE.md** - System design and microservices
- **REPORT.md** - Academic report template
- **ENHANCEMENT_SUMMARY.md** - What was improved

---

## 🚢 Deployment (When Ready)

### Local Docker
```bash
docker build -t shortvid-frontend .
docker run -p 3000:3000 shortvid-frontend
```

### GCP Deployment
```bash
# Push to Google Cloud
docker tag shortvid-frontend gcr.io/PROJECT_ID/shortvid-frontend
docker push gcr.io/PROJECT_ID/shortvid-frontend

# Deploy to GKE
kubectl apply -f deployment.yaml
```

---

## 📞 Common Commands

```bash
# Start development server
npm start

# Install new package
npm install package-name

# Check for errors
npm run lint

# View server logs
npm run dev

# Stop server
Ctrl + C
```

---

## ✅ Checklist for Person 2

- [x] Understand HTML/CSS/JavaScript structure
- [x] Run `npm install` successfully
- [x] Start server with `npm start`
- [x] View all 6 pages in browser
- [x] Test form validation
- [x] Test navigation between pages
- [x] Read ARCHITECTURE.md
- [x] Read README.md
- [x] Understand API structure
- [ ] **NEXT:** Wait for backend teams
- [ ] **NEXT:** Help integrate real APIs
- [ ] **NEXT:** Test with full backend
- [ ] **NEXT:** Deploy to GKE

---

**You're all set! Start with `npm install && npm start`** 🎉

Any questions? Check README.md or ARCHITECTURE.md for more details.

---

*Last Updated: December 15, 2025*
