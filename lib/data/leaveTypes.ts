export type LeaveType = {
  id: string;
  name: string;
  maxDays: number;
  description: string;
};

export const mockLeaveTypes: LeaveType[] = [
  {
    id: '1',
    name: 'Annual Leave',
    maxDays: 21,
    description: 'Annual vacation leave',
  },
  {
    id: '2',
    name: 'Sick Leave',
    maxDays: 10,
    description: 'Medical leave',
  },
  {
    id: '3',
    name: 'Maternity Leave',
    maxDays: 90,
    description: 'Maternity leave for new mothers',
  },
  {
    id: '4',
    name: 'Paternity Leave',
    maxDays: 14,
    description: 'Paternity leave for new fathers',
  },
  {
    id: '5',
    name: 'Emergency Leave',
    maxDays: 5,
    description: 'Emergency personal leave',
  },
];

