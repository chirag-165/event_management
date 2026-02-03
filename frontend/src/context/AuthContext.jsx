import { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../api/api';
import { decodeToken } from '../utils/helpers';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Load user from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setToken(storedToken);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // Sign up
  const signUp = async (userData) => {
    try {
      const response = await authAPI.signup(userData);
      const { token: newToken, user: newUser } = response.data;

      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(newUser));

      toast.success('Account created successfully!');
      return { success: true, user: newUser };
    } catch (error) {
      const message = error.response?.data?.message || 'Sign up failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Sign in
  const signIn = async (credentials) => {
    try {
      const response = await authAPI.signin(credentials);
      const { token: newToken, user: newUser } = response.data;

      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(newUser));

      toast.success('Signed in successfully!');
      return { success: true, user: newUser };
    } catch (error) {
      const message = error.response?.data?.message || 'Sign in failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Sign out
  const signOut = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info('Signed out successfully');
  };

  // Check if user is admin
  const isAdmin = () => {
    return user?.role === 'admin' || user?.role === 'superadmin';
  };

  // Check if user is superadmin
  const isSuperAdmin = () => {
    return user?.role === 'superadmin';
  };

  const value = {
    user,
    token,
    loading,
    signUp,
    signIn,
    signOut,
    isAdmin,
    isSuperAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


