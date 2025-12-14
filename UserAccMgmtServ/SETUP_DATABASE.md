# PostgreSQL Setup Guide

## The Problem

The error `password authentication failed for user "postgres"` means:
- PostgreSQL is running and reachable ✅
- But the password in your `.env` file doesn't match your PostgreSQL setup ❌

## Where to Get PostgreSQL Credentials

### Option 1: If PostgreSQL is Already Installed

1. **Check if PostgreSQL is running:**
   ```bash
   # Windows (PowerShell)
   Get-Service -Name postgresql*
   
   # Or check if port 5432 is in use
   netstat -an | findstr 5432
   ```

2. **Find your PostgreSQL password:**
   - **If you set it during installation:** Use that password
   - **If you forgot it:** You may need to reset it (see below)
   - **Default on Windows:** Sometimes it's the Windows user password or blank

3. **Try connecting with psql:**
   ```bash
   # Try with default postgres user
   psql -U postgres
   
   # Or with your Windows username
   psql -U your_windows_username
   ```

### Option 2: If Using Docker PostgreSQL

If you're using Docker for PostgreSQL:

```bash
# Run PostgreSQL in Docker
docker run --name postgres-db \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=video_app \
  -p 5432:5432 \
  -d postgres

# Then use in .env:
DB_PASSWORD=your_password
```

### Option 3: Reset PostgreSQL Password (Windows)

If you need to reset the postgres user password:

1. **Find PostgreSQL data directory:**
   - Usually: `C:\Program Files\PostgreSQL\<version>\data\`
   - Or check: `C:\Users\<YourUser>\AppData\Local\PostgreSQL\`

2. **Edit `pg_hba.conf`:**
   - Find the file in the data directory
   - Change authentication method to `trust` temporarily:
     ```
     host    all             all             127.0.0.1/32            trust
     ```

3. **Restart PostgreSQL service:**
   ```bash
   # PowerShell as Administrator
   Restart-Service postgresql*
   ```

4. **Connect and set new password:**
   ```bash
   psql -U postgres
   ALTER USER postgres WITH PASSWORD 'new_password';
   ```

5. **Revert `pg_hba.conf` back to `md5` or `scram-sha-256`**

### Option 4: Use a Different User

You can create a new PostgreSQL user instead:

```sql
-- Connect as postgres user first
CREATE USER video_app_user WITH PASSWORD 'your_secure_password';
CREATE DATABASE video_app OWNER video_app_user;
GRANT ALL PRIVILEGES ON DATABASE video_app TO video_app_user;
```

Then update `.env`:
```
DB_USER=video_app_user
DB_PASSWORD=your_secure_password
DB_NAME=video_app
```

## Quick Test

1. **Test if PostgreSQL is running:**
   ```bash
   # Try to connect (will prompt for password)
   psql -U postgres -h localhost
   ```

2. **If connection works, note the password you used**

3. **Update `.env` file with that password**

## Common Default Credentials

- **Username:** `postgres` (most common)
- **Password:** 
  - The password you set during PostgreSQL installation
  - Sometimes your Windows user password
  - Sometimes blank (empty string `""`)
  - Sometimes `postgres` (if you set it that way)

## Create the Database

Once you have working credentials, create the database:

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE video_app;

-- Create the users table
\c video_app

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL
);
```

## Update .env File

Edit `UserAccMgmtServ/.env` with your actual credentials:

```env
PORT=3001
JWT_SECRET=change_me_to_something_secure
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_actual_password_here
DB_NAME=video_app
```

## Test Again

```bash
cd UserAccMgmtServ
node testDb.js
```

You should see: `DB Connected: { now: ... }`

