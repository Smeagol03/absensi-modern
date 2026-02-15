import Dexie, { Table } from 'dexie';

export interface PendingAttendance {
  id?: number;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
  };
  photo?: File;
  status: 'pending';
  userId: string;
  tenantId: string;
}

export interface OfflineAttendance {
  id?: string;
  checkInTime: string;
  checkOutTime?: string;
  status: string;
  location: {
    latitude: number;
    longitude: number;
  };
  userId: string;
  tenantId: string;
}

export class OfflineDatabase extends Dexie {
  pendingAttendance!: Table<PendingAttendance, number>;
  offlineAttendance!: Table<OfflineAttendance, string>;

  constructor() {
    super('AttendanceDB');

    this.version(1).stores({
      pendingAttendance: '++id, timestamp, userId, tenantId',
      offlineAttendance: 'id, checkInTime, userId, tenantId',
    });
  }
}

const db = new OfflineDatabase();

export class OfflineService {
  static async addPendingAttendance(data: PendingAttendance) {
    try {
      const id = await db.pendingAttendance.add(data);
      return { data: { id }, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  }

  static async getPendingAttendance(userId: string, tenantId: string) {
    try {
      const pending = await db.pendingAttendance
        .where('userId')
        .equals(userId)
        .and((item) => item.tenantId === tenantId)
        .toArray();
      return { data: pending, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  }

  static async removePendingAttendance(id: number) {
    try {
      await db.pendingAttendance.delete(id);
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  static async cacheAttendance(attendance: OfflineAttendance) {
    try {
      await db.offlineAttendance.put(attendance);
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  static async getCachedAttendance(userId: string, tenantId: string) {
    try {
      const cached = await db.offlineAttendance
        .where('userId')
        .equals(userId)
        .and((item) => item.tenantId === tenantId)
        .reverse()
        .limit(50)
        .toArray();
      return { data: cached, error: null };
    } catch (error) {
      return { data: null, error: error as Error };
    }
  }

  static async clearPendingAttendance(userId: string, tenantId: string) {
    try {
      await db.pendingAttendance
        .where('userId')
        .equals(userId)
        .and((item) => item.tenantId === tenantId)
        .delete();
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  }

  static getDatabase() {
    return db;
  }
}
