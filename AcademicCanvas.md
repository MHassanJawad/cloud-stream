# Short Video App - Project Report Skeleton

## 1. Introduction

### Background
This report documents the development of a Short Video App using microservices architecture on Google Cloud Platform (GCP). The project demonstrates scalable, cloud-native application design with independent, deployable services.

### Project Objectives
- Build a frontend microservice for video content
- Design scalable backend services
- Deploy on Google Kubernetes Engine (GKE)
- Implement load testing and performance monitoring
- Demonstrate microservices communication patterns

### Scope
This report covers:
- Architecture design
- Microservices implementation
- API specifications
- GCP deployment strategy
- Load testing results
- Performance analysis

---

## 2. Architecture Overview

### System Design
[Insert architecture diagram here from ARCHITECTURE.md]

### Key Components
- **Frontend (ViewGeneratorServ):** User interface and API orchestration
- **Backend Microservices:** Independent services handling specific domains
- **Cloud Infrastructure:** GCP services for data persistence and storage
- **Orchestration:** Kubernetes for container management

### Communication Patterns
- REST APIs between services
- Asynchronous messaging (optional)
- Load balancing with Kubernetes services

---

## 3. Microservices Description

### 3.1 ViewGeneratorServ (Frontend)
**Port:** 3000
**Purpose:** User-facing web interface
**Technologies:** HTML5, CSS3, JavaScript, Node.js/Express

**Key Features:**
- User authentication pages
- Video upload interface
- Video listing and management
- Storage/usage dashboard
- Responsive design

**Dependencies:**
- Express.js
- (Will depend on backend services)

### 3.2 UserAccMgmtServ (Authentication)
**Port:** 5001
**Purpose:** User authentication and account management

**Responsibilities:**
- User registration
- User login
- JWT token generation
- Password management
- User profile management

### 3.3 StorageMgmtServ (Storage Management)
**Port:** 5002
**Purpose:** Storage quota and capacity management

**Responsibilities:**
- Track storage usage per user
- Enforce storage limits
- Quota allocation
- Cleanup policies

### 3.4 VideoServ (Video Management)
**Port:** 5003
**Purpose:** Video content management

**Responsibilities:**
- Upload video files
- Retrieve video list
- Delete videos
- Update video metadata
- Video processing coordination

### 3.5 UsageMntrServ (Usage Monitoring)
**Port:** 5004
**Purpose:** Monitor and report usage metrics

**Responsibilities:**
- Track daily API usage
- Monitor storage consumption
- Generate usage reports
- Alert on quota violations

### 3.6 LoggingServ (Logging)
**Port:** 5005
**Purpose:** Centralized logging

**Responsibilities:**
- Aggregate logs from all services
- Log rotation and retention
- Debug and error tracking

---

## 4. API Specifications

### 4.1 Authentication APIs

#### Register User
```
POST /api/auth/register
Request: { email, password }
Response: { success, message }
```

#### Login User
```
POST /api/auth/login
Request: { email, password }
Response: { token, user_id }
```

### 4.2 Video APIs

#### Upload Video
```
POST /api/videos/upload
Headers: { Authorization: Bearer <token> }
Body: { video_file, title, description }
Response: { video_id, status }
```

#### List Videos
```
GET /api/videos/list
Headers: { Authorization: Bearer <token> }
Response: [ { video_id, title, size, created_date } ]
```

#### Delete Video
```
DELETE /api/videos/{video_id}
Headers: { Authorization: Bearer <token> }
Response: { success, message }
```

### 4.3 Storage APIs

#### Get Storage Info
```
GET /api/storage/usage
Headers: { Authorization: Bearer <token> }
Response: { used_mb, total_mb, percentage }
```

#### Get Daily Usage
```
GET /api/usage/daily
Headers: { Authorization: Bearer <token> }
Response: { used_mb, limit_mb, reset_time }
```

---

## 5. Deployment on GCP

### 5.1 Google Cloud Platform Services
- **GKE:** Container orchestration and hosting
- **Cloud Storage:** Video file storage
- **Cloud SQL:** Relational database for user data and metadata
- **Cloud Run (Optional):** Serverless deployment option
- **Cloud CDN:** Content delivery and caching

### 5.2 Deployment Architecture
- Each microservice packaged as Docker container
- Deployed to GKE as separate Kubernetes Deployments
- Services exposed via Kubernetes Services
- Load balancing handled by Kubernetes Ingress

### 5.3 Deployment Steps
1. Containerize each microservice (Dockerfile)
2. Push images to Google Container Registry (GCR)
3. Create Kubernetes manifests (YAML)
4. Deploy to GKE cluster
5. Configure networking and ingress
6. Setup monitoring and logging with Cloud Logging

---

## 6. Load Testing

### 6.1 Testing Strategy
- **Tool:** Apache JMeter / Locust
- **Scenarios:**
  - Concurrent user login (100-1000 users)
  - Video upload traffic
  - Video list retrieval
  - Storage query performance

### 6.2 Test Cases
| Scenario | Users | Duration | Expected RPS |
|----------|-------|----------|--------------|
| Login peak | 500 | 5 min | 100/sec |
| Upload surge | 200 | 10 min | 50/sec |
| List query | 1000 | 5 min | 200/sec |

### 6.3 Performance Metrics
- Response time (p50, p95, p99)
- Throughput (requests/second)
- Error rate
- Resource utilization (CPU, Memory)

### 6.4 Results & Findings
[To be filled after running tests]

---

## 7. Conclusion

### Key Achievements
- ✅ Microservices architecture implemented
- ✅ Frontend service deployed and functional
- ✅ Scalable cloud infrastructure designed
- ✅ API contracts defined

### Challenges & Learnings
[To be documented during development]

### Future Improvements
- Implement real-time video processing
- Add advanced caching strategies
- Setup auto-scaling policies
- Implement service mesh (Istio)
- Add comprehensive monitoring dashboards

### Recommendations
1. Implement CI/CD pipeline for automated deployment
2. Setup distributed tracing with Jaeger/Cloud Trace
3. Implement API rate limiting
4. Add comprehensive error handling
5. Setup comprehensive security policies

---

**Report Status:** In Progress
**Last Updated:** [Current Date]
**Project Lead:** Person 2
