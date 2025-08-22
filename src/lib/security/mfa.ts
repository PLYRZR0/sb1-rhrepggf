import { db } from '../database/storage';
import { SHA1 } from 'crypto-js';
import { enc } from 'crypto-js';

// Simple TOTP implementation for browser
function generateTOTP(secret: string, window = 30): string {
  const counter = Math.floor(Date.now() / 1000 / window);
  const input = counter.toString().padStart(16, '0');
  const hash = SHA1(enc.Hex.parse(input));
  const offset = hash.words[hash.words.length - 1] & 0xf;
  const binary = ((hash.words[offset] & 0x7fffffff) >>> 0).toString();
  return binary.slice(-6).padStart(6, '0');
}
import type { MfaSettings } from '../../types/security';

export async function setupMfa(userId: string): Promise<{ secret: string; qrCode: string }> {
  const secret = enc.Hex.stringify(enc.Random.generate(20));
  const qrCode = `otpauth://totp/EliteLease:${userId}?secret=${secret}&issuer=EliteLease`;
  
  // Generate backup codes
  const backupCodes = Array.from({ length: 10 }, () => 
    Math.random().toString(36).substring(2, 15).toUpperCase()
  );

  const existing = db.findOne('mfa_settings', { userId });
  if (existing) {
    db.update('mfa_settings', existing.id, {
      secret,
      backupCodes,
      enabled: false
    });
  } else {
    db.insert('mfa_settings', {
      userId,
      secret,
      backupCodes,
      enabled: false,
      createdAt: new Date().toISOString()
    });
  }

  return { secret, qrCode };
}

export async function verifyMfaToken(userId: string, token: string): Promise<boolean> {
  const settings = db.findOne('mfa_settings', { userId });

  if (!settings?.secret) return false;

  const generatedToken = generateTOTP(settings.secret);
  return token === generatedToken;
}

export async function getMfaSettings(userId: string): Promise<MfaSettings | null> {
  const settings = db.findOne('mfa_settings', { userId });

  if (!settings) return null;

  return {
    enabled: settings.enabled,
    secret: settings.secret,
    backupCodes: settings.backupCodes
  };
}

export async function enableMfa(userId: string, token: string): Promise<boolean> {
  const isValid = await verifyMfaToken(userId, token);
  
  if (!isValid) return false;

  const settings = db.findOne('mfa_settings', { userId });
  if (settings) {
    db.update('mfa_settings', settings.id, { enabled: true });
  }

  return true;
}

export async function disableMfa(userId: string, token: string): Promise<boolean> {
  const isValid = await verifyMfaToken(userId, token);
  
  if (!isValid) return false;

  const settings = db.findOne('mfa_settings', { userId });
  if (settings) {
    db.update('mfa_settings', settings.id, { enabled: false });
  }

  return true;
}