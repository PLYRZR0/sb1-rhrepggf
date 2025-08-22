import { SHA256, enc } from 'crypto-js';
import type { User } from '../auth/types';

interface TokenPayload {
  id: string;
  email: string;
  exp: number;
}

// In production, use a proper JWT library
export function generateToken(user: User): string {
  const payload: TokenPayload = {
    id: user.id,
    email: user.email,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  };

  // Simple token generation - replace with proper JWT in production
  const data = JSON.stringify(payload);
  const signature = SHA256(data + 'your-secret-key').toString();
  return `${btoa(data)}.${signature}`;
}

export function verifyToken(token: string): boolean {
  try {
    const [data, signature] = token.split('.');
    const payload = JSON.parse(atob(data));
    const expectedSignature = SHA256(data + 'your-secret-key').toString();
    
    return signature === expectedSignature && payload.exp > Date.now();
  } catch {
    return false;
  }
}