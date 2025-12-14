# User Account Management Service

JWT-based authentication microservice for user registration, login, and identity management.

## Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your database credentials and JWT secret.

4. Create the database table:
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL
);
```

5. Start the service:
```bash
npm start
```

The service will run on port 3001.

## Docker

Build the Docker image:
```bash
docker build -t user-acc-mgmt .
```

Run the container:
```bash
docker run -p 3001:3001 --env-file .env user-acc-mgmt
```

## API Documentation

See [API.md](./API.md) for complete API documentation.

## Conventions

See [CONVENTIONS.md](./CONVENTIONS.md) for authentication and identity conventions.

