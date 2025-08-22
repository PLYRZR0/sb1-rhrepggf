import { SHA256 } from 'crypto-js';

// In production, use a proper password hashing library like bcrypt
export function hashPassword(password: string): string {
  return SHA256(password).toString();
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}