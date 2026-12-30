import { INITIAL_USER_PROGRESS, DB_STORAGE_KEYS } from './schema';
import { UserProgressState } from '@/types';

/**
 * Lightweight local database client.
 * Encapsulates persistence so SQLite or AsyncStorage can be plugged in
 * without modifying repositories, services, or UI.
 */
class LocalDatabaseClient {
  private store = new Map<string, unknown>();

  constructor() {
    this.store.set(DB_STORAGE_KEYS.USER_PROGRESS, structuredCloneSafe(INITIAL_USER_PROGRESS));
  }

  get<T>(key: string): T | undefined {
    return this.store.get(key) as T | undefined;
  }

  set<T>(key: string, value: T): void {
    this.store.set(key, structuredCloneSafe(value));
  }

  reset(): void {
    this.store.set(DB_STORAGE_KEYS.USER_PROGRESS, structuredCloneSafe(INITIAL_USER_PROGRESS));
  }
}

function structuredCloneSafe<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export const dbClient = new LocalDatabaseClient();
