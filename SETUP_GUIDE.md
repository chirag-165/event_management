# EventEase Setup Guide

## Quick Start Commands

### 1. Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud) - no local setup needed
```

### 2. Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example if it exists)
# Create .env with following content:
cat > .env << EOF
PORT=5000
MONGO_URI=your_mongo_uri_here
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
EOF

# Edit .env and update MONGO_URI and JWT_SECRET
# MONGO_URI examples:
#   Local: mongodb://localhost:27017/eventease
#   Atlas: mongodb+srv://username:password@cluster.mongodb.net/eventease?retryWrites=true&w=majority

# Seed superadmin user
node utils/seedAdmin.js

# Start backend server
npm run dev
```

### 3. Frontend Setup (New Terminal)
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
VITE_API_URL=http://localhost:5000/api
EOF

# Start frontend server
npm run dev
```

## Environment Variables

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

## MongoDB Connection

### Local MongoDB
1. Install MongoDB locally
2. Start MongoDB: `mongod`
3. Use connection string: `mongodb://localhost:27017/eventease`

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Create database user
4. Get connection string
5. Update `MONGO_URI` in backend `.env`

Example Atlas connection string:
```
mongodb+srv://username:password@cluster.mongodb.net/eventease?retryWrites=true&w=majority
```

## Default Admin Credentials

After running the seed script:
- **Email:** `admin@eventease.com`
- **Password:** `Admin@123`
- **Role:** `superadmin`

## Verification Steps

1. **Backend Health Check**
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return: `{ success: true, message: "EventEase API is running" }`

2. **Frontend Access**
   - Open browser: `http://localhost:3000`
   - Should see homepage

3. **Database Connection**
   - Check backend console for: `✅ MongoDB Connected: ...`

4. **Admin Login**
   - Go to `http://localhost:3000/signin`
   - Login with: `admin@eventease.com` / `Admin@123`
   - Should redirect to dashboard

## Production Build

### Build Frontend
```bash
cd frontend
npm run build
```

### Start Backend (Serves Frontend)
```bash
cd backend
NODE_ENV=production npm start
```

Application will be available at `http://localhost:5000`

## Troubleshooting

### CORS Errors
- Check backend CORS configuration
- Verify `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

### Authentication Issues
- Check `JWT_SECRET` in backend `.env`
- Verify token stored in localStorage
- Clear localStorage and sign in again

### Database Connection Issues
- Verify MongoDB is running (local) or connection string is correct (Atlas)
- Check `MONGO_URI` in backend `.env`
- Check network connectivity

### Build Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (v16+)

## Testing

See [INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md) for detailed testing steps.

## Support

For issues or questions:
1. Check [README.md](./README.md) for documentation
2. Check [INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md) for testing
3. Check backend/frontend console for errors
4. Verify environment variables are set correctly

