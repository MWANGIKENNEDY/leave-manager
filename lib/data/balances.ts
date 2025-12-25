export type LeaveBalance = {
  userId: string;
  leaveTypeId: string;
  totalDays: number;
  usedDays: number;
  remainingDays: number;
};

export const mockBalances: LeaveBalance[] = [
  // John Doe balances
  { userId: '1', leaveTypeId: '1', totalDays: 21, usedDays: 0, remainingDays: 21 },
  { userId: '1', leaveTypeId: '2', totalDays: 10, usedDays: 0, remainingDays: 10 },
  { userId: '1', leaveTypeId: '3', totalDays: 90, usedDays: 0, remainingDays: 90 },
  { userId: '1', leaveTypeId: '4', totalDays: 14, usedDays: 0, remainingDays: 14 },
  
  // Alice Johnson balances
  { userId: '4', leaveTypeId: '1', totalDays: 21, usedDays: 0, remainingDays: 21 },
  { userId: '4', leaveTypeId: '2', totalDays: 10, usedDays: 3, remainingDays: 7 },
  { userId: '4', leaveTypeId: '3', totalDays: 90, usedDays: 0, remainingDays: 90 },
  { userId: '4', leaveTypeId: '4', totalDays: 14, usedDays: 0, remainingDays: 14 },
  
  // Bob Williams balances
  { userId: '5', leaveTypeId: '1', totalDays: 21, usedDays: 0, remainingDays: 21 },
  { userId: '5', leaveTypeId: '2', totalDays: 10, usedDays: 0, remainingDays: 10 },
  { userId: '5', leaveTypeId: '3', totalDays: 90, usedDays: 0, remainingDays: 90 },
  { userId: '5', leaveTypeId: '4', totalDays: 14, usedDays: 0, remainingDays: 14 },
];

