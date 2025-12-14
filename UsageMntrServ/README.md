# Usage Monitoring Service

Microservice for tracking user usage and checking daily bandwidth limits.

## Prerequisites

- Node.js 18+
- User Account Management Service (Person 1) running on port 3001
- Storage Service (Person 2) running on port 3002

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your service URLs if different from defaults.

4. Start the service:
```bash
npm start
```

The service will run on port 3004.

## API Endpoints

### POST `/api/usage/track`
Track upload or delete usage.

**Request Body:**
```json
{
  "userId": "user1@example.com",
  "change": 10
}
```

**Response:**
```json
{
  "userId": "user1@example.com",
  "usedToday": 50,
  "totalUsed": 500
}
```

### GET `/api/usage/check/:userId`
Check if user is within daily bandwidth limit.

**Response:**
```json
{
  "allowed": true
}
```

## Integration

This service integrates with:
- **User Account Management Service** (port 3001) - for user authentication
- **Storage Service** (port 3002) - for storage usage tracking

## Health Check

```bash
GET http://localhost:3004/health
```

