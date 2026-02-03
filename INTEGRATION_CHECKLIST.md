# EventEase Integration Checklist

## ✅ Integration Tasks Completed

### 1. CORS Configuration
- [x] Backend CORS allows all origins in development (`origin: true`)
- [x] Backend CORS configured for production with `FRONTEND_URL` env variable
- [x] CORS credentials enabled
- [x] CORS configured in `backend/server.js`

### 2. Axios Configuration
- [x] Axios instance uses `VITE_API_URL` from environment variable
- [x] Axios interceptor attaches `Authorization: Bearer <token>` header when token exists
- [x] Axios response interceptor handles 401 errors and redirects to signin
- [x] Token stored in localStorage
- [x] Configuration in `frontend/src/api/api.js`

### 3. Authentication Context
- [x] AuthContext stores user data from API response
- [x] User data includes: `id`, `name`, `email`, `role`
- [x] Token stored in localStorage
- [x] User stored in localStorage as JSON
- [x] `isAdmin()` and `isSuperAdmin()` methods implemented
- [x] Sign up, sign in, sign out functions implemented
- [x] Configuration in `frontend/src/context/AuthContext.jsx`

### 4. Route Protection
- [x] Backend routes protected with `protect` middleware
- [x] Backend admin routes protected with `authorize` middleware
- [x] Frontend routes protected with `PrivateRoute` component
- [x] Frontend admin routes protected with `AdminRoute` component
- [x] Routes configured in `frontend/src/App.jsx`

### 5. Static File Serving
- [x] Backend serves frontend build in production
- [x] Static files served from `frontend/dist` directory
- [x] React routing handled with catch-all route
- [x] API routes excluded from static file serving
- [x] Configuration in `backend/server.js`

### 6. Error Handling
- [x] Backend error handler returns consistent JSON format: `{ success: false, message }`
- [x] Frontend shows toast notifications for API errors using react-toastify
- [x] Error handler logs errors for debugging
- [x] Error handler in `backend/middleware/errorHandler.js`
- [x] Toast notifications configured in `frontend/src/main.jsx`

### 7. Seed Script
- [x] Seed script creates superadmin user
- [x] Email: `admin@eventease.com`
- [x] Password: `Admin@123`
- [x] Role: `superadmin`
- [x] Script in `backend/utils/seedAdmin.js`

## 🧪 Testing Checklist

### 1. User Registration
- [ ] Create user via `POST /api/auth/signup`
- [ ] Verify user stored in MongoDB `users` collection
- [ ] Verify JWT token returned in response
- [ ] Verify user role is `user` by default
- [ ] Test frontend signup form
- [ ] Verify user redirected after signup

### 2. User Authentication
- [ ] Sign in via `POST /api/auth/signin`
- [ ] Verify JWT token returned in response
- [ ] Verify token contains user ID and role
- [ ] Test invalid credentials (should return error)
- [ ] Test frontend signin form
- [ ] Verify user redirected after signin (admin -> dashboard, user -> home)

### 3. Event Management (Admin)
- [ ] Sign in as admin/superadmin
- [ ] Create event via `POST /api/events`
- [ ] Verify event stored in MongoDB `events` collection
- [ ] Update event via `PUT /api/events/:id`
- [ ] Delete event via `DELETE /api/events/:id`
- [ ] Test unauthorized access (should return 403)
- [ ] Test frontend event creation form
- [ ] Test frontend event update form
- [ ] Test frontend event deletion

### 4. Event Registration
- [ ] Sign in as regular user
- [ ] Register for event via `POST /api/registrations`
- [ ] Verify registration stored in MongoDB `registrations` collection
- [ ] Verify audit log created with action `register_event`
- [ ] Test duplicate registration (should return error)
- [ ] Test frontend registration form
- [ ] Verify registration success message

### 5. User Role Management
- [ ] Sign in as superadmin
- [ ] Promote user to admin via `PATCH /api/admin/users/:id/role`
- [ ] Verify user role updated in database
- [ ] Verify audit log created with action `promote_user` or `demote_user`
- [ ] Test admin promoting to superadmin (should fail - only superadmin can)
- [ ] Test frontend user role management
- [ ] Verify role dropdown works correctly

### 6. Dashboard & Analytics
- [ ] Sign in as admin
- [ ] Access dashboard via `GET /api/admin/dashboard`
- [ ] Verify stats include: `totalUsers`, `totalEvents`, `totalRegistrations`
- [ ] Verify `registrationsPerEvent` aggregation returns correct data
- [ ] Test unauthorized access (should return 403)
- [ ] Test frontend dashboard page
- [ ] Verify charts display correctly (Bar chart, Pie chart)
- [ ] Verify stats cards display correct numbers

### 7. Frontend Integration
- [ ] Frontend loads and displays events
- [ ] User can sign up and sign in
- [ ] User can register for events
- [ ] Admin can access dashboard
- [ ] Admin can create/edit/delete events
- [ ] Admin can manage users
- [ ] Protected routes redirect to signin if not authenticated
- [ ] Admin routes show "Not Authorized" for non-admin users
- [ ] Dark mode toggle works
- [ ] Responsive design works on mobile

### 8. Error Handling
- [ ] API errors show toast notifications
- [ ] 401 errors redirect to signin
- [ ] 403 errors show "Not Authorized" message
- [ ] 404 errors show "Not Found" message
- [ ] Network errors show error message
- [ ] Validation errors show specific error messages

## 🚀 Commands to Run

### Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# No local setup needed, just use connection string
```

### Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env and update values
cp .env.example .env

# Seed superadmin user
node utils/seedAdmin.js

# Start development server
npm run dev
```

### Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env and update values
cp .env.example .env

# Start development server
npm run dev
```

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# Start backend (serves frontend)
cd ../backend
npm start
```

## 🔍 Verification Steps

1. **Backend Running**
   - Check `http://localhost:5000/api/health`
   - Should return: `{ success: true, message: "EventEase API is running" }`

2. **Frontend Running**
   - Check `http://localhost:3000`
   - Should display homepage

3. **Database Connected**
   - Check backend console for MongoDB connection message
   - Should see: `✅ MongoDB Connected: ...`

4. **Authentication Working**
   - Sign up new user
   - Sign in with credentials
   - Check localStorage for token and user data

5. **Admin Access**
   - Sign in as admin (admin@eventease.com / Admin@123)
   - Access dashboard
   - Create event
   - Manage users

## 📝 Notes

- Default admin credentials: `admin@eventease.com` / `Admin@123`
- Backend runs on port 5000
- Frontend runs on port 3000
- MongoDB connection required for backend to work
- JWT token expires in 7 days (configurable via `JWT_EXPIRES_IN`)
- CORS allows all origins in development
- Static files served in production from `frontend/dist`

## 🐛 Troubleshooting

### CORS Errors
- Check backend CORS configuration
- Verify `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

### Authentication Issues
- Check JWT_SECRET in backend `.env`
- Verify token stored in localStorage
- Check token expiration
- Clear localStorage and sign in again

### Database Connection Issues
- Verify MongoDB is running (local) or connection string is correct (Atlas)
- Check `MONGO_URI` in backend `.env`
- Check network connectivity

### Build Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (v16+)

