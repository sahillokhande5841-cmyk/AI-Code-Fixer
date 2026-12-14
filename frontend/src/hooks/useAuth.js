import { useState, useCallback } from 'react';
import {
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
} from '../services/mockAuth.js';

export function useAuth() {
  const [user, setUser] = useState(() => getCurrentUser());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const clearError = useCallback(() => {
    setError('');
  }, []);

  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    setError('');
    try {
      const loggedInUser = await loginUser(credentials);
      setUser(loggedInUser);
      return loggedInUser;
    } catch (err) {
      setError(err.message || 'Login failed.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (details) => {
    setIsLoading(true);
    setError('');
    try {
      const newUser = await registerUser(details);
      setUser(newUser);
      return newUser;
    } catch (err) {
      setError(err.message || 'Registration failed.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
    setError('');
  }, []);

  return {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    error,
    clearError,
    login,
    register,
    logout,
  };
}
