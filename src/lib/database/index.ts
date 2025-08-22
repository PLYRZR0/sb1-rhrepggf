import { db } from './storage';

export async function initializeDatabase() {
  // Always load from localStorage to ensure data consistency
  await db.loadFromLocalStorage();
}

export { db };