// ============================================
// ShortVid Frontend - App.js
// Microservice: ViewGeneratorServ
// ============================================

// API Configuration
const API_CONFIG = {
  AUTH_SERVICE: process.env.AUTH_SERVICE_URL || 'http://localhost:5001/api/auth',
  VIDEO_SERVICE: process.env.VIDEO_SERVICE_URL || 'http://localhost:5003/api/videos',
  STORAGE_SERVICE: process.env.STORAGE_SERVICE_URL || 'http://localhost:5002/api/storage',
  USAGE_SERVICE: process.env.USAGE_SERVICE_URL || 'http://localhost:5004/api/usage',
};

// ============================================
// Utility Functions
// ============================================

function showAlert(message, type = 'info') {
  const alertDiv = document.getElementById('alertMessage');
  if (alertDiv) {
    alertDiv.textContent = message;
    alertDiv.className = `alert alert-${type} show`;
    setTimeout(() => {
      alertDiv.classList.remove('show');
    }, 4000);
  }
}

function isLoggedIn() {
  return !!localStorage.getItem('jwt_token');
}

function getToken() {
  return localStorage.getItem('jwt_token');
}

function setToken(token) {
  localStorage.setItem('jwt_token', token);
  updateNavigation();
}

function clearToken() {
  localStorage.removeItem('jwt_token');
  localStorage.removeItem('user_email');
  updateNavigation();
}

function updateNavigation() {
  const loginBtn = document.getElementById('loginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const ctaLogin = document.getElementById('ctaLogin');
  const ctaRegister = document.getElementById('ctaRegister');

  if (isLoggedIn()) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    if (ctaLogin) ctaLogin.style.display = 'none';
    if (ctaRegister) {
      ctaRegister.textContent = 'Go to Dashboard';
      ctaRegister.href = 'dashboard.html';
    }
  } else {
    if (loginBtn) loginBtn.style.display = 'inline-block';
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (ctaLogin) ctaLogin.style.display = 'inline-block';
    if (ctaRegister) {
      ctaRegister.textContent = 'Get Started';
      ctaRegister.href = 'register.html';
    }
  }
}

function validateEmail(email) {
  const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return re.test(email);
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (field) {
    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('form-error')) {
      errorElement.textContent = message;
      errorElement.classList.add('show');
    }
  }
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  if (field) {
    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('form-error')) {
      errorElement.classList.remove('show');
    }
  }
}

// ============================================
// Authentication Functions
// ============================================

async function register() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword')?.value;

  let isValid = true;

  if (!email) {
    showError('email', 'Email is required');
    isValid = false;
  } else if (!validateEmail(email)) {
    showError('email', 'Please enter a valid email');
    isValid = false;
  } else {
    clearError('email');
  }

  if (!password) {
    showError('password', 'Password is required');
    isValid = false;
  } else if (password.length < 6) {
    showError('password', 'Password must be at least 6 characters');
    isValid = false;
  } else {
    clearError('password');
  }

  if (confirmPassword && password !== confirmPassword) {
    showError('confirmPassword', 'Passwords do not match');
    isValid = false;
  } else if (confirmPassword) {
    clearError('confirmPassword');
  }

  if (!isValid) return;

  console.log('📤 Register API Call:', {
    url: API_CONFIG.AUTH_SERVICE + '/register',
    email: email,
    timestamp: new Date().toISOString()
  });

  showAlert('✅ Registration successful! Redirecting to login...', 'success');
  
  setTimeout(() => {
    window.location.href = 'login.html';
  }, 1500);

  /* TODO: Replace with actual API call
  try {
    const response = await fetch(API_CONFIG.AUTH_SERVICE + '/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (response.ok) {
      showAlert('Registration successful!', 'success');
      setTimeout(() => window.location.href = 'login.html', 1500);
    } else {
      showAlert(data.message || 'Registration failed', 'error');
    }
  } catch (error) {
    showAlert('Error: ' + error.message, 'error');
  }
  */
}

async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  let isValid = true;

  if (!email) {
    showError('email', 'Email is required');
    isValid = false;
  } else {
    clearError('email');
  }

  if (!password) {
    showError('password', 'Password is required');
    isValid = false;
  } else {
    clearError('password');
  }

  if (!isValid) return;

  console.log('🔐 Login API Call:', {
    url: API_CONFIG.AUTH_SERVICE + '/login',
    email: email,
    timestamp: new Date().toISOString()
  });

  showAlert('✅ Login successful! Redirecting...', 'success');
  
  const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' + Date.now();
  setToken(mockToken);
  localStorage.setItem('user_email', email);

  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1500);

  /* TODO: Replace with actual API call
  try {
    const response = await fetch(API_CONFIG.AUTH_SERVICE + '/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (response.ok) {
      setToken(data.token);
      localStorage.setItem('user_email', email);
      showAlert('Login successful!', 'success');
      setTimeout(() => window.location.href = 'dashboard.html', 1500);
    } else {
      showAlert(data.message || 'Login failed', 'error');
    }
  } catch (error) {
    showAlert('Error: ' + error.message, 'error');
  }
  */
}

function logout() {
  clearToken();
  showAlert('✅ Logged out successfully!', 'success');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

// ============================================
// Video Management Functions
// ============================================

async function uploadVideo() {
  if (!isLoggedIn()) {
    showAlert('Please login first', 'warning');
    window.location.href = 'login.html';
    return;
  }

  const fileInput = document.getElementById('videoFile');
  const title = document.getElementById('videoTitle')?.value || 'Untitled Video';
  const status = document.getElementById('status');

  if (!fileInput.files[0]) {
    showAlert('Please select a video file', 'error');
    return;
  }

  const file = fileInput.files[0];
  const maxSize = 50 * 1024 * 1024;

  if (file.size > maxSize) {
    showAlert('File size exceeds 50MB limit', 'error');
    return;
  }

  if (!file.type.startsWith('video/')) {
    showAlert('Please select a valid video file', 'error');
    return;
  }

  showAlert('🔄 Uploading video...', 'info');

  console.log('📹 Upload API Call:', {
    url: API_CONFIG.VIDEO_SERVICE + '/upload',
    file: file.name,
    size: file.size,
    title: title,
    timestamp: new Date().toISOString()
  });

  setTimeout(() => {
    showAlert('✅ Video uploaded successfully!', 'success');
    fileInput.value = '';
    if (document.getElementById('videoTitle')) {
      document.getElementById('videoTitle').value = '';
    }
  }, 2000);

  /* TODO: Replace with actual API call with FormData
  try {
    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', title);

    const response = await fetch(API_CONFIG.VIDEO_SERVICE + '/upload', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + getToken() },
      body: formData
    });
    const data = await response.json();
    if (response.ok) {
      showAlert('Video uploaded!', 'success');
      loadVideos();
    } else {
      showAlert(data.message || 'Upload failed', 'error');
    }
  } catch (error) {
    showAlert('Upload error: ' + error.message, 'error');
  }
  */
}

async function deleteVideo(videoId) {
  if (!confirm('Are you sure you want to delete this video?')) {
    return;
  }

  console.log('🗑️ Delete API Call:', {
    url: API_CONFIG.VIDEO_SERVICE + '/delete/' + videoId,
    videoId: videoId,
    timestamp: new Date().toISOString()
  });

  showAlert('✅ Video deleted successfully!', 'success');

  /* TODO: Replace with actual API call
  try {
    const response = await fetch(API_CONFIG.VIDEO_SERVICE + '/' + videoId, {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + getToken() }
    });
    if (response.ok) {
      showAlert('Video deleted!', 'success');
      loadVideos();
    } else {
      showAlert('Delete failed', 'error');
    }
  } catch (error) {
    showAlert('Delete error: ' + error.message, 'error');
  }
  */
}

async function replaceVideo(videoId) {
  if (!isLoggedIn()) {
    showAlert('Please login first', 'warning');
    return;
  }

  const fileInput = document.getElementById('replaceVideoFile');
  if (!fileInput || !fileInput.files[0]) {
    showAlert('Please select a video file', 'error');
    return;
  }

  console.log('🔄 Replace API Call:', {
    url: API_CONFIG.VIDEO_SERVICE + '/replace/' + videoId,
    videoId: videoId,
    timestamp: new Date().toISOString()
  });

  showAlert('✅ Video replaced successfully!', 'success');
}

async function loadStorageInfo() {
  console.log('📊 Storage API Call:', {
    url: API_CONFIG.STORAGE_SERVICE + '/status',
    timestamp: new Date().toISOString()
  });

  const mockStorage = {
    used: 30,
    total: 50,
    percentage: 60
  };

  updateStorageDisplay(mockStorage);
}

async function loadUsageInfo() {
  console.log('⚡ Usage API Call:', {
    url: API_CONFIG.USAGE_SERVICE + '/daily',
    timestamp: new Date().toISOString()
  });

  const mockUsage = {
    used: 40,
    daily_limit: 100,
    percentage: 40
  };

  updateUsageDisplay(mockUsage);
}

function updateStorageDisplay(data) {
  const storageCard = document.getElementById('storageCard');
  if (storageCard) {
    const percentage = Math.round((data.used / data.total) * 100);
    const barFill = storageCard.querySelector('.storage-bar-fill');
    if (barFill) {
      barFill.style.width = percentage + '%';
      barFill.classList.toggle('warning', percentage >= 80);
    }
    const text = storageCard.querySelector('.storage-percentage');
    if (text) {
      text.textContent = `${data.used}MB / ${data.total}MB (${percentage}%)`;
    }
  }
}

function updateUsageDisplay(data) {
  const usageCard = document.getElementById('usageCard');
  if (usageCard) {
    const percentage = Math.round((data.used / data.daily_limit) * 100);
    const barFill = usageCard.querySelector('.storage-bar-fill');
    if (barFill) {
      barFill.style.width = percentage + '%';
      barFill.classList.toggle('warning', percentage >= 100);
    }
    const text = usageCard.querySelector('.storage-percentage');
    if (text) {
      text.textContent = `${data.used}MB / ${data.daily_limit}MB (${percentage}%)`;
    }
  }
}

// ============================================
// Page Initialization
// ============================================

window.addEventListener('DOMContentLoaded', () => {
  updateNavigation();
  
  if (window.location.pathname.includes('dashboard')) {
    if (!isLoggedIn()) {
      showAlert('Please login first', 'warning');
      setTimeout(() => window.location.href = 'login.html', 1500);
    } else {
      loadStorageInfo();
      loadUsageInfo();
    }
  }
});

console.log('✅ ShortVid Frontend Loaded');
console.log('API Configuration:', API_CONFIG);
