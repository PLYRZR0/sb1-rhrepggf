import { db } from '../database/storage';

export async function exportUserData(userId: string): Promise<Record<string, any>> {
  const tables = [
    'profiles',
    'cars',
    'tickets',
    'chat_messages',
    'privacy_settings',
    'data_processing_logs'
  ];

  const data: Record<string, any> = {};

  for (const table of tables) {
    data[table] = db.find(table, { userId });
  }

  return data;
}

export async function deleteUserData(userId: string): Promise<void> {
  // Delete user data from all tables
  const tables = [
    'cars',
    'tickets',
    'chat_messages',
    'privacy_settings',
    'data_processing_logs',
    'profiles'
  ];

  for (const table of tables) {
    const items = db.find(table, { userId });
    items.forEach(item => db.delete(table, item.id));
  }

  // Delete the user
  db.delete('users', userId);
}

export async function logDataAccess(
  userId: string,
  action: string,
  details: Record<string, any>
): Promise<void> {
  await db.insert('data_processing_logs', {
    userId,
    action,
    details,
    processor: 'system',
    purpose: 'user_request',
    legalBasis: 'consent',
    createdAt: new Date().toISOString()
  });
}