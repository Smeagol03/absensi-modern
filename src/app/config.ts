import { Client, Account, Databases, Storage, Functions } from 'appwrite';

const client = new Client();

client
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const functions = new Functions(client);

export { client };

export const DB_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || 'default';

export const COLLECTIONS = {
  USERS: 'users',
  ATTENDANCE: 'attendance',
  TENANTS: 'tenants',
  LOCATIONS: 'locations',
} as const;

export const BUCKETS = {
  PHOTOS: 'attendance-photos',
} as const;
