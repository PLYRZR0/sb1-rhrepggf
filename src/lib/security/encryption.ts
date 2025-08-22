import { createHash, randomBytes } from 'crypto';

// Key derivation
export function deriveKey(password: string, salt: string): string {
  return createHash('sha256')
    .update(password + salt)
    .digest('hex');
}

// Data encryption
export function encrypt(data: string, key: string): { encrypted: string; iv: string } {
  const iv = randomBytes(16).toString('hex');
  const cipher = crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: Buffer.from(iv, 'hex')
    },
    Buffer.from(key, 'hex'),
    Buffer.from(data)
  );
  
  return {
    encrypted: Buffer.from(cipher).toString('hex'),
    iv
  };
}

// Data decryption
export function decrypt(encrypted: string, key: string, iv: string): string {
  const decipher = crypto.subtle.decrypt(
    {
      name: 'AES-GCM',
      iv: Buffer.from(iv, 'hex')
    },
    Buffer.from(key, 'hex'),
    Buffer.from(encrypted, 'hex')
  );
  
  return Buffer.from(decipher).toString();
}