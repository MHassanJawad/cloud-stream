# Cloud Stream Project

Microservices-based cloud streaming application with separate services for user management, storage, and usage monitoring.

## Project Structure

```
cloud-stream/
├── UserAccMgmtServ/     # Person 1: User Account Management Service (Port 3001)
├── UsageMntrServ/        # Person 3: Usage Monitoring Service (Port 3004)
├── docs/                 # Project documentation
└── README.md            # This file
```

## Services

### 1. User Account Management Service (UserAccMgmtServ)
- **Port:** 3001
- **Purpose:** JWT-based authentication and user management
- **Features:**
  - User registration
  - User login
  - JWT token generation
  - User profile management

**Documentation:** See [UserAccMgmtServ/README.md](./UserAccMgmtServ/README.md)

### 2. Usage Monitoring Service (UsageMntrServ)
- **Port:** 3004
- **Purpose:** Track user usage and check daily bandwidth limits
- **Features:**
  - Track upload/delete usage
  - Check daily bandwidth limits
  - Integration with Storage Service

**Documentation:** See [UsageMntrServ/README.md](./UsageMntrServ/README.md)

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL (for UserAccMgmtServ)
- npm or yarn

### Running Services

1. **User Account Management Service:**
   ```bash
   cd UserAccMgmtServ
   npm install
   # Configure .env with database credentials
   npm start
   ```

2. **Usage Monitoring Service:**
   ```bash
   cd UsageMntrServ
   npm install
   # Configure .env with service URLs
   npm start
   ```

## API Endpoints

### User Account Management Service
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user (protected)

### Usage Monitoring Service
- `POST /api/usage/track` - Track usage
- `GET /api/usage/check/:userId` - Check daily limit

## Development

Each service is in its own folder and can be developed independently. Services communicate via HTTP APIs.

## Git Branches

- `main` - Main development branch
- `frontend` - Frontend development branch

## License

ISC

