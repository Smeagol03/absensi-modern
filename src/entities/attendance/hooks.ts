import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { COLLECTIONS } from '@/app/config';
import { AppwriteService } from '@/app/services/appwrite.service';
import { OfflineService } from '@/app/services/offline.service';
import type { Attendance, CheckInSchema } from './model';

export function useAttendanceList(userId: string, tenantId: string) {
  return useQuery({
    queryKey: ['attendance', userId, tenantId],
    queryFn: async () => {
      const { data, error } = await AppwriteService.listDocuments(
        COLLECTIONS.ATTENDANCE,
        [
          `userId=${userId}`,
          `tenantId=${tenantId}`,
          'orderDesc[]=checkInTime',
          'limit=50',
        ]
      );

      if (!error && data) {
        return data as Attendance[];
      }

      // Fallback to offline data
      const offline = await OfflineService.getCachedAttendance(userId, tenantId);
      return offline.data || [];
    },
  });
}

export function useCheckIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CheckInSchema) => {
      // Will be implemented with actual auth context later
      const attendance = {
        ...data,
        userId: 'temp-user-id', // Placeholder
        tenantId: 'temp-tenant-id', // Placeholder
        date: new Date().toISOString().split('T')[0],
        checkInTime: new Date().toISOString(),
        status: 'on-time' as const,
      };

      // Try to create on Appwrite, queue for offline if fails
      const result = await AppwriteService.createDocument(
        COLLECTIONS.ATTENDANCE,
        attendance
      );

      if (result.error) {
        // Queue for offline sync
        await OfflineService.addPendingAttendance(attendance);
      }

      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
}
