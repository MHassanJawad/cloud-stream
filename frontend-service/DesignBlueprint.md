# Short Video App - Architecture Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND LAYER                          │
├─────────────────────────────────────────────────────────────────┤
│                   ViewGeneratorServ (Port 3000)                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  - index.html      (Landing page)                         │ │
│  │  - login.html      (User login)                           │ │
│  │  - register.html   (User registration)                    │ │
│  │  - upload.html     (Video upload)                         │ │
│  │  - videos.html     (Video list & management)              │ │
│  │  - style.css       (UI styling)                           │ │
│  │  - app.js          (Frontend logic & API calls)           │ │
│  │  - server.js       (Express server)                       │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                 ┌────────────┼────────────┐
                 │            │            │
                 ▼            ▼            ▼
        ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
        │UserAccMgmt   │ │StorageMgmt   │ │VideoServ     │
        │Service       │ │Service       │ │Service       │
        │(Port 5001)   │ │(Port 5002)   │ │(Port 5003)   │
        └──────────────┘ └──────────────┘ └──────────────┘
                 │            │            │
        (Auth API│)(Upload API│)(List API  │)
                 │            │            │
                 └────────────┼────────────┘
                              │
                 ┌────────────┼────────────┐
                 │            │            │
                 ▼            ▼            ▼
        ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
        │Cloud SQL     │ │Cloud Storage │ │UsageMntr     │
        │(Databases)   │ │(Bucket)      │ │Service       │
        │              │ │              │ │(Port 5004)   │
        └──────────────┘ └──────────────┘ └──────────────┘
                              │
                              ▼
                        ┌──────────────┐
                        │GKE Cluster   │
                        │(Orchestration)
                        └──────────────┘
```

## API Communication Flow

1. **Login/Register Flow:**
   - ViewGeneratorServ → UserAccMgmtServ → Cloud SQL
   - Returns JWT token

2. **Upload Video Flow:**
   - ViewGeneratorServ → VideoServ → Cloud Storage
   - VideoServ → StorageMgmtServ → tracks storage usage

3. **Video List Flow:**
   - ViewGeneratorServ → VideoServ → Cloud SQL
   - Shows videos + metadata

4. **Usage Monitoring:**
   - ViewGeneratorServ → UsageMntrServ
   - Shows storage and daily usage

## Microservices Summary

| Service | Port | Purpose |
|---------|------|---------|
| ViewGeneratorServ | 3000 | Frontend UI |
| UserAccMgmtServ | 5001 | Authentication |
| StorageMgmtServ | 5002 | Storage quota management |
| VideoServ | 5003 | Video CRUD operations |
| UsageMntrServ | 5004 | Usage analytics |
| LoggingServ | 5005 | Centralized logging |

## Deployment Environment

- **GKE Cluster:** Kubernetes for orchestration
- **Cloud Storage:** Video files storage
- **Cloud SQL:** User data, video metadata

---
*Architecture created for Short Video App Project*
