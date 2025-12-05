import { useState, useEffect, useCallback } from 'react';
import { AuthState } from '../types';
import { login as apiLogin, register as apiRegister, getCurrentUser } from '../services/api';
import { saveAuthToken, getAuthToken, saveUser, getUser, clearAllAuth } from '../services/storage';

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      const savedUser = getUser();
      
      if (token && savedUser) {
        setAuthState({
          user: savedUser,
          token,
          isAuthenticated: true,
        });
      }
      
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const response = await apiLogin(username, password);
    const token = response.access_token;
    
    saveAuthToken(token);
    
    // Get user info
    const user = await getCurrentUser();
    saveUser(user);
    
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
    
    return user;
  }, []);

  const register = useCallback(async (username: string, password: string) => {
    const response = await apiRegister(username, password);
    const token = response.access_token;
    
    saveAuthToken(token);
    
    // Get user info
    const user = await getCurrentUser();
    saveUser(user);
    
    setAuthState({
      user,
      token,
      isAuthenticated: true,
    });
    
    return user;
  }, []);

  const logout = useCallback(() => {
    clearAllAuth();
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  }, []);

  return {
    ...authState,
    isLoading,
    login,
    register,
    logout,
  };
}
