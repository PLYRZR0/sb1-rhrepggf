import { useState, useEffect, type ReactNode } from 'react';
import { AuthContext } from './context';
import { login, register, logout } from './api';
import { setStoredToken, removeStoredToken, setStoredUser, removeStoredUser } from './storage';
import { startInactivityTimer, stopInactivityTimer } from './session';
import { getStoredUser } from './storage';
import { db } from '../database/storage';
import type { AuthState, AuthContextType } from './types';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: false,
    error: null
  });

  // Initialize users on mount if needed
  useEffect(() => {
    // Clear any stale data on mount
    if (!getStoredUser()) {
      removeStoredToken();
      stopInactivityTimer();
    }

    // Restore user session if exists
    const storedUser = getStoredUser();
    if (storedUser) {
      setState(prev => ({ ...prev, user: storedUser }));
      startInactivityTimer(() => signOut());
    }
  }, []);

  const signIn = async (identifier: string, password: string) => {
    setState(prev => ({ ...prev, loading: true }));
    setState(prev => ({ ...prev, error: null }));

    try {
      const result = await login(identifier, password);
      setStoredToken(result.token);
      setStoredUser(result.user);
      startInactivityTimer(() => signOut());
      setState(prev => ({ 
        ...prev, 
        user: result.user,
        loading: false,
        error: null
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to sign in'
      }));
      throw err;
    }
  };

  const signUp = async (email: string, username: string, password: string) => {
    setState(prev => ({ ...prev, loading: true }));
    setState(prev => ({ ...prev, error: null }));

    try {
      // Validate password
      if (password.length < 8) throw new Error('Wachtwoord moet minimaal 8 karakters lang zijn');
      if (!/[A-Z]/.test(password)) throw new Error('Wachtwoord moet minimaal één hoofdletter bevatten');
      if (!/[a-z]/.test(password)) throw new Error('Wachtwoord moet minimaal één kleine letter bevatten'); 
      if (!/[0-9]/.test(password)) throw new Error('Wachtwoord moet minimaal één cijfer bevatten');
      if (!/[^A-Za-z0-9]/.test(password)) throw new Error('Wachtwoord moet minimaal één speciaal teken bevatten');

      const result = await register(email, username, password);
      setStoredToken(result.token);
      setStoredUser(result.user);
      startInactivityTimer(() => signOut());
      setState(prev => ({ 
        ...prev, 
        user: result.user,
        loading: false,
        error: null
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to sign up'
      }));
      throw error;
    }
  };

  const signOut = async () => {
    await logout();
    removeStoredToken();
    removeStoredUser();
    stopInactivityTimer();
    setState(prev => ({ ...prev, user: null }));
  };

  return (
    <AuthContext.Provider 
      value={{ 
        ...state, 
        signIn,
        signUp, 
        signOut 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}