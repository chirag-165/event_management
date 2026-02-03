# EventEase Backend

Event Management System Backend API built with Node.js, Express, and MongoDB.

## Features

- ✅ JWT Authentication
- ✅ Role-Based Access Control (RBAC)
- ✅ Event Management (CRUD)
- ✅ User Registration for Events
- ✅ Admin Dashboard with Analytics
- ✅ Audit Logging
- ✅ User Role Management

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Update the following variables:
     ```
     PORT=5000
     MONGO_URI=your_mongo_uri_here
     JWT_SECRET=your_jwt_secret_here
     JWT_EXPIRES_IN=7d
     ```

3. **Seed Superadmin User**
   ```bash
   node utils/seedAdmin.js
   ```
   This creates a superadmin user with:
   - Email: `admin@eventease.com`
   - Password: `Admin@123`

4. **Start Server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user

### Events
- `GET /api/events` - Get all events (Public)
- `GET /api/events/:id` - Get event by ID (Public)
- `POST /api/events` - Create event (Admin)
- `PUT /api/events/:id` - Update event (Admin)
- `DELETE /api/events/:id` - Delete event (Admin)

### Registrations
- `POST /api/registrations` - Register for event (Protected)
- `GET /api/registrations` - Get all registrations (Admin)

### Admin
- `GET /api/admin/users` - Get all users (Admin)
- `PATCH /api/admin/users/:id/role` - Update user role (Admin/Superadmin)
- `GET /api/admin/audit-logs` - Get audit logs (Admin)
- `GET /api/admin/dashboard` - Get dashboard stats (Admin)

## User Roles

- **user** - Default role, can register for events
- **admin** - Can manage events and users, view dashboard
- **superadmin** - Full access, can promote users to superadmin

## Project Structure

```
backend/
├── config/          # Database configuration
├── controllers/     # Route controllers
├── models/          # MongoDB models
├── routes/          # API routes
├── middleware/      # Auth & error handlers
├── utils/           # Utility functions (seed, audit)
└── server.js        # Entry point
```


