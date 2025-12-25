export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export type LeaveRequest = {
  id: string;
  userId: string;
  userName: string;
  leaveTypeId: string;
  leaveTypeName: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  submittedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
};

// Helper function to calculate days between dates
export function calculateDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
  return diffDays;
}

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    userId: '1',
    userName: 'John Doe',
    leaveTypeId: '1',
    leaveTypeName: 'Annual Leave',
    startDate: '2024-12-20',
    endDate: '2024-12-25',
    days: 6,
    reason: 'Family vacation',
    status: 'pending',
    submittedAt: '2024-12-01T10:00:00Z',
  },
  {
    id: '2',
    userId: '4',
    userName: 'Alice Johnson',
    leaveTypeId: '2',
    leaveTypeName: 'Sick Leave',
    startDate: '2024-12-15',
    endDate: '2024-12-17',
    days: 3,
    reason: 'Medical appointment',
    status: 'approved',
    submittedAt: '2024-11-28T09:00:00Z',
    reviewedBy: 'Jane Smith',
    reviewedAt: '2024-11-29T14:00:00Z',
  },
  {
    id: '3',
    userId: '5',
    userName: 'Bob Williams',
    leaveTypeId: '1',
    leaveTypeName: 'Annual Leave',
    startDate: '2024-12-30',
    endDate: '2025-01-05',
    days: 7,
    reason: 'New Year holiday',
    status: 'pending',
    submittedAt: '2024-12-02T11:00:00Z',
  },
];

