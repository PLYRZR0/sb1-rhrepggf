import { db } from '../database/storage';
import { DatabaseError, DB_ERRORS } from '../database/errors';
import type { Profile } from './types';

export async function getProfile(userId: string): Promise<Profile | null> {
  return db.findOne<Profile>('profiles', { userId });
}

export async function createProfile(data: Omit<Profile, 'id' | 'createdAt' | 'updatedAt'>): Promise<Profile> {
  const now = new Date().toISOString();
  
  // Check if profile already exists
  const existing = await getProfile(data.userId);
  if (existing) {
    throw new DatabaseError(
      'Profile already exists',
      DB_ERRORS.DUPLICATE
    );
  }

  return db.insert<Profile>('profiles', {
    ...data,
    createdAt: now,
    updatedAt: now
  });
}

export async function updateProfile(userId: string, data: Partial<Profile>): Promise<Profile> {
  const profile = await getProfile(userId);
  if (!profile) {
    throw new DatabaseError(
      'Profile not found',
      DB_ERRORS.NOT_FOUND
    );
  }

  const updated = db.update<Profile>('profiles', profile.id, {
    ...data,
    updatedAt: new Date().toISOString()
  });

  if (!updated) {
    throw new DatabaseError(
      'Failed to update profile',
      DB_ERRORS.NOT_FOUND
    );
  }

  return updated;
}