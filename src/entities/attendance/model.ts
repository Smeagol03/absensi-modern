export interface Attendance {
  $id: string;
  userId: string;
  tenantId: string;
  date: string; // YYYY-MM-DD
  checkInTime: string; // ISO timestamp
  checkOutTime?: string;
  location: {
    latitude: number;
    longitude: number;
  };
  photoId?: string;
  status: AttendanceStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type AttendanceStatus = 'on-time' | 'late' | 'absent' | 'on-leave';

export interface AttendanceStatistics {
  total: number;
  onTime: number;
  late: number;
  absent: number;
  onLeave: number;
  averageCheckIn?: string;
}
