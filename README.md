# EventEase - Event Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing and attending events. Features JWT authentication, role-based access control, event management, user registration, and admin dashboard with analytics.

## 🚀 Features

### User Features
- ✅ User registration and authentication (JWT)
- ✅ Browse and search events
- ✅ View event details
- ✅ Register for events
- ✅ Dark/Light theme toggle
- ✅ Responsive design

### Admin Features
- ✅ Admin dashboard with analytics (Recharts)
- ✅ Create, update, and delete events
- ✅ Manage users and roles
- ✅ View registration statistics
- ✅ Audit logging
- ✅ Role-based access control (user, admin, superadmin)

### Technical Features
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose
- ✅ JWT authentication
- ✅ Protected routes (frontend and backend)
- ✅ Error handling middleware
- ✅ CORS configuration
- ✅ Production-ready static file serving
- ✅ Environment variable configuration
- ✅ Seed script for superadmin

## 📋 Prerequisites

Before running the application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd mern
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env` and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongo_uri_here
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
```

**MongoDB URI Examples:**
- Local: `mongodb://localhost:27017/eventease`
- Atlas: `mongodb+srv://username:password@cluster.mongodb.net/eventease?retryWrites=true&w=majority`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Seed Superadmin User

```bash
# From backend directory
cd backend
node utils/seedAdmin.js
```

This creates a superadmin user with:
- **Email:** `admin@eventease.com`
- **Password:** `Admin@123`
- **Role:** `superadmin`

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend (serves frontend):**
```bash
cd backend
npm start
```

The application will be available on `http://localhost:5000`

## 📁 Project Structure

```
mern/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── eventController.js # Event CRUD operations
│   │   ├── registrationController.js # Registration logic
│   │   └── adminController.js # Admin operations
│   ├── models/
│   │   ├── User.js            # User schema
│   │   ├── Event.js           # Event schema
│   │   ├── Registration.js    # Registration schema
│   │   └── AuditLog.js        # Audit log schema
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── events.js          # Event routes
│   │   ├── registrations.js   # Registration routes
│   │   └── admin.js           # Admin routes
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   └── errorHandler.js    # Error handling
│   ├── utils/
│   │   ├── seedAdmin.js       # Seed script
│   │   └── auditLogger.js     # Audit logging utility
│   └── server.js              # Express server
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js         # Axios configuration
│   │   ├── components/
│   │   │   ├── Navbar.jsx     # Navigation bar
│   │   │   ├── Footer.jsx     # Footer
│   │   │   ├── EventCard.jsx  # Event card component
│   │   │   ├── Spinner.jsx    # Loading spinner
│   │   │   ├── PrivateRoute.jsx # Protected route
│   │   │   └── AdminRoute.jsx # Admin route
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Auth context
│   │   ├── pages/
│   │   │   ├── HomePage.jsx   # Home page
│   │   │   ├── EventsPage.jsx # Events listing
│   │   │   ├── EventDetails.jsx # Event details
│   │   │   ├── SignUp.jsx     # Registration
│   │   │   ├── SignIn.jsx     # Login
│   │   │   ├── Dashboard.jsx  # Admin dashboard
│   │   │   ├── ManageEvents.jsx # Event management
│   │   │   ├── ManageUsers.jsx # User management
│   │   │   ├── RegisterEvent.jsx # Event registration
│   │   │   └── NotFound.jsx   # 404 page
│   │   ├── utils/
│   │   │   └── helpers.js     # Utility functions
│   │   └── styles/
│   │       └── index.css      # Global styles
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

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

## 🧪 Testing Checklist

### 1. User Registration
- [ ] Create user via `POST /api/auth/signup`
- [ ] Verify user is stored in MongoDB `users` collection
- [ ] Verify JWT token is returned
- [ ] Check user role is set to `user` by default

### 2. User Authentication
- [ ] Sign in with credentials via `POST /api/auth/signin`
- [ ] Verify JWT token is returned
- [ ] Verify token contains user ID and role
- [ ] Test invalid credentials (should return error)

### 3. Event Management (Admin)
- [ ] Sign in as admin/superadmin
- [ ] Create event via `POST /api/events`
- [ ] Verify event is stored in MongoDB `events` collection
- [ ] Update event via `PUT /api/events/:id`
- [ ] Delete event via `DELETE /api/events/:id`
- [ ] Test unauthorized access (should return 403)

### 4. Event Registration
- [ ] Sign in as regular user
- [ ] Register for event via `POST /api/registrations`
- [ ] Verify registration is stored in MongoDB `registrations` collection
- [ ] Verify audit log is created with action `register_event`
- [ ] Test duplicate registration (should return error)

### 5. User Role Management
- [ ] Sign in as superadmin
- [ ] Promote user to admin via `PATCH /api/admin/users/:id/role`
- [ ] Verify user role is updated in database
- [ ] Verify audit log is created with action `promote_user` or `demote_user`
- [ ] Test admin promoting to superadmin (should fail - only superadmin can)

### 6. Dashboard & Analytics
- [ ] Sign in as admin
- [ ] Access dashboard via `GET /api/admin/dashboard`
- [ ] Verify stats include: `totalUsers`, `totalEvents`, `totalRegistrations`
- [ ] Verify `registrationsPerEvent` aggregation returns correct data
- [ ] Test unauthorized access (should return 403)

### 7. Frontend Integration
- [ ] Frontend loads and displays events
- [ ] User can sign up and sign in
- [ ] User can register for events
- [ ] Admin can access dashboard
- [ ] Admin can create/edit/delete events
- [ ] Admin can manage users
- [ ] Protected routes redirect to signin if not authenticated
- [ ] Admin routes show "Not Authorized" for non-admin users

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Protected API routes with middleware
- CORS configuration
- Helmet.js for security headers
- Input validation
- Error handling middleware

## 🌙 Dark Mode

The application supports dark/light theme toggle:
- Theme preference is stored in localStorage
- Toggle button in navigation bar
- Automatic theme detection on first visit

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=your_mongo_uri_here
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running (local) or connection string is correct (Atlas)
- Check firewall settings
- Verify network connectivity

### CORS Errors
- Ensure backend CORS is configured correctly
- Check `VITE_API_URL` in frontend `.env`
- Verify backend is running on correct port

### Authentication Issues
- Check JWT_SECRET is set in backend `.env`
- Verify token is stored in localStorage
- Check token expiration
- Clear localStorage and sign in again

### Build Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (v16+)

## 📚 Additional Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

## 👥 User Roles

- **user** - Default role, can register for events
- **admin** - Can manage events and users, view dashboard
- **superadmin** - Full access, can promote users to superadmin

## 🎯 Default Admin Credentials

After running the seed script:
- **Email:** `admin@eventease.com`
- **Password:** `Admin@123`
- **Role:** `superadmin`

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email info@eventease.com or create an issue in the repository.

---

**Built with ❤️ using MERN Stack**

