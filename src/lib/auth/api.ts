import { db } from '../database/storage';
import { hashPassword, verifyPassword } from '../security/password'; 
import { generateToken } from '../security/token';
import { initializeDatabase } from '../database/migrations';
import type { User } from './types';

interface AuthResponse {
  user: User;
  token: string;
}

export async function login(identifier: string, password: string): Promise<AuthResponse> {
  // Initialize database if needed
  initializeDatabase();
  
  // Find user by email or username (case insensitive)
  const user = db.findOne<User>('users', (u) => 
    u.email.toLowerCase() === identifier.toLowerCase() ||
    u.username.toLowerCase() === identifier.toLowerCase());

  if (!user || !user.password) {
    throw new Error('Invalid login credentials');
  }

  // Verify password
  const isValid = verifyPassword(password, user.password);
  if (!isValid) {
    throw new Error('Invalid login credentials');
  }

  // Generate token
  const token = generateToken(user);

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return {
    user: userWithoutPassword,
    token
  };
}

export async function register(email: string, username: string, password: string, role: string = 'gebruiker'): Promise<AuthResponse> {
  // Initialize database if needed
  initializeDatabase();

  // Check if user exists
  const existing = db.findOne<User>('users', (u) => 
    u.email.toLowerCase() === email.toLowerCase() || 
    u.username.toLowerCase() === username.toLowerCase()
  );

  if (existing) {
    throw new Error('Email of gebruikersnaam is al geregistreerd');
  }

  // Create new user
  const hashedPassword = hashPassword(password);
  const newUser = {
    id: crypto.randomUUID(),
    email,
    username,
    password: hashedPassword,
    role,
    createdAt: new Date().toISOString()
  };

  try {
    const user = db.insert<User>('users', newUser);
  
    // Generate token
    const token = generateToken(user);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return {
      user: userWithoutPassword,
      token
    };
  } catch (err) {
    throw new Error('Failed to create user account');
  }
}

export async function logout(): Promise<void> {
  // In a real app, we would invalidate the token on the server
  return Promise.resolve();
}