# EventEase Frontend

Modern React frontend for EventEase - Event Management System.

## Features

- ✅ React 18 with Vite
- ✅ Tailwind CSS for styling
- ✅ Framer Motion for animations
- ✅ React Router v6 for navigation
- ✅ Axios for API calls
- ✅ Recharts for data visualization
- ✅ React Helmet for SEO
- ✅ React Toastify for notifications
- ✅ Dark/Light theme support
- ✅ Responsive design

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Update `VITE_API_URL` to point to your backend API:
     ```
     VITE_API_URL=http://localhost:5000/api
     ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── api/           # API configuration and endpoints
│   ├── components/    # Reusable components
│   ├── context/       # React context providers
│   ├── pages/         # Page components
│   ├── styles/        # Global styles
│   └── utils/         # Utility functions
├── public/            # Static assets
└── index.html         # HTML template
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features

- **Authentication**: Sign up, sign in, and sign out
- **Events**: Browse, view, and register for events
- **Admin Dashboard**: View statistics and analytics
- **Event Management**: Create, update, and delete events (admin only)
- **User Management**: Manage user roles (admin only)
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on all device sizes

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Technologies

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router v6
- Axios
- Recharts
- React Helmet Async
- React Toastify

