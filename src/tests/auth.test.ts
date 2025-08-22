import { describe, it, expect, beforeEach } from 'vitest';
import { login, register } from '../lib/auth/api';
import { db } from '../lib/database/storage';

describe('Authentication', () => {
  beforeEach(() => {
    db.clear();
  });

  describe('login', () => {
    it('should login with valid credentials', async () => {
      // Register user first
      await register('test@example.com', 'testuser', 'Password123!');

      const result = await login('test@example.com', 'Password123!');
      
      expect(result.user).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw error with invalid credentials', async () => {
      await expect(
        login('wrong@example.com', 'wrongpass')
      ).rejects.toThrow('Invalid login credentials');
    });
  });

  describe('register', () => {
    it('should register new user', async () => {
      const result = await register('new@example.com', 'newuser', 'Password123!');
      
      expect(result.user).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user.email).toBe('new@example.com');
    });

    it('should throw error for existing email', async () => {
      await register('exists@example.com', 'existsuser', 'Password123!');

      await expect(
        register('exists@example.com', 'newuser', 'Password123!')
      ).rejects.toThrow('Email already registered');
    });

    it('should validate password requirements', async () => {
      await expect(
        register('test@example.com', 'testuser', 'weak')
      ).rejects.toThrow('Password must be at least 8 characters');
    });
  });
});