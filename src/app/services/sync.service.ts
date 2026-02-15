import { AppwriteService } from './appwrite.service';
import { COLLECTIONS } from '../config';
import { OfflineService } from './offline.service';

export class SyncService {
  static async syncPendingAttendance() {
    try {
      // Get current user context (should be passed from auth context)
      // This is a placeholder - actual implementation would get user from auth
      const dummyUserId = 'temp'; // Placeholder

      const { data: pendingList, error: getError } =
        await OfflineService.getPendingAttendance(dummyUserId, 'default');

      if (getError || !pendingList || pendingList.length === 0) {
        return { synced: 0, error: getError ?? null };
      }

      let syncedCount = 0;

      for (const pending of pendingList) {
        try {
          // Create attendance record on Appwrite
          const { data, error: createError } = await AppwriteService.createDocument(
            COLLECTIONS.ATTENDANCE,
            pending
          );

          if (!createError && data) {
            // Successfully uploaded, remove from pending
            await OfflineService.removePendingAttendance(pending.id!);
            syncedCount++;
          }
        } catch (error) {
          console.error('Failed to sync attendance record:', error);
        }
      }

      return { synced: syncedCount, error: null };
    } catch (error) {
      return { synced: 0, error: error as Error };
    }
  }

  static async syncAll() {
    try {
      const attendanceResult = await this.syncPendingAttendance();

      return {
        success: true,
        synced: attendanceResult.synced,
        error: attendanceResult.error,
      };
    } catch (error) {
      return {
        success: false,
        synced: 0,
        error: error as Error,
      };
    }
  }
}
