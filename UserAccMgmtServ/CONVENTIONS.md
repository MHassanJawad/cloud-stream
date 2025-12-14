# Authentication and Identity Conventions

This document defines the fixed authentication and identity conventions for the project.

## User Identity

- **User ID**: UUID (string format)
- User identifiers are stored and transmitted as UUID strings

## Authentication Header Format

All authenticated requests must include the following header:

```
Authorization: Bearer <JWT>
```

Where `<JWT>` is a JSON Web Token string.

## JWT Payload Structure

The JWT payload contains the following fields:

- `userId` (string): The UUID of the user
- `email` (string): The user's email address
- `role` (string): The user's role (e.g., "user", "admin")

## JWT Expiry

- JWT tokens expire after **24 hours** from issuance

## Service Configuration

- **Service Port**: 3001
- The User Account Management Service listens on port 3001

## Database Schema

The users table follows this structure:

```sql
users(
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  role TEXT,
  created_at TIMESTAMP
)
```

