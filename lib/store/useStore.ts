import { create } from 'zustand';
import { User } from '../data/users';
import { LeaveRequest, LeaveStatus, calculateDays } from '../data/leaveRequests';
import { LeaveType } from '../data/leaveTypes';
import { LeaveBalance } from '../data/balances';
import { mockUsers } from '../data/users';
import { mockLeaveRequests } from '../data/leaveRequests';
import { mockLeaveTypes } from '../data/leaveTypes';
import { mockBalances } from '../data/balances';

type Role = 'employee' | 'manager' | 'admin';

interface AppState {
  // Auth state
  currentUser: User | null;
  currentRole: Role;
  
  // Data
  users: User[];
  leaveTypes: LeaveType[];
  leaveRequests: LeaveRequest[];
  balances: LeaveBalance[];
  
  // UI state
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  
  // Actions
  setCurrentUser: (user: User | null) => void;
  setCurrentRole: (role: Role) => void;
  addLeaveRequest: (request: Omit<LeaveRequest, 'id' | 'days' | 'status' | 'submittedAt'>) => void;
  updateLeaveRequestStatus: (id: string, status: LeaveStatus, reviewedBy: string) => void;
  addLeaveType: (leaveType: Omit<LeaveType, 'id'>) => void;
  updateLeaveType: (id: string, leaveType: Partial<LeaveType>) => void;
  deleteLeaveType: (id: string) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
  updateBalance: (userId: string, leaveTypeId: string, days: number) => void;
}

export const useStore = create<AppState>((set) => ({
  // Initial state
  currentUser: mockUsers[0],
  currentRole: 'employee',
  users: mockUsers,
  leaveTypes: mockLeaveTypes,
  leaveRequests: mockLeaveRequests,
  balances: mockBalances,
  toast: null,
  
  // Actions
  setCurrentUser: (user) => set({ currentUser: user }),
  
  setCurrentRole: (role) => {
    set((state) => {
      const user = state.users.find((u) => u.role === role) || state.users[0];
      return { currentRole: role, currentUser: user };
    });
  },
  
  addLeaveRequest: (request) => {
    set((state) => {
      const days = calculateDays(request.startDate, request.endDate);
      const user = state.users.find((u) => u.id === request.userId);
      const leaveType = state.leaveTypes.find((lt) => lt.id === request.leaveTypeId);

      const newRequest: LeaveRequest = {
        ...request,
        id: Date.now().toString(),
        days,
        status: 'pending',
        submittedAt: new Date().toISOString(),
        userName: user?.name || 'Unknown',
        leaveTypeName: leaveType?.name || 'Unknown',
      };

      return {
        leaveRequests: [...state.leaveRequests, newRequest],
      };
    });
  },
  
  updateLeaveRequestStatus: (id, status, reviewedBy) => {
    set((state) => {
      const request = state.leaveRequests.find((req) => req.id === id);
      if (!request) return state;

      const updatedRequests = state.leaveRequests.map((req) => {
        if (req.id === id) {
          return {
            ...req,
            status,
            reviewedBy,
            reviewedAt: new Date().toISOString(),
          };
        }
        return req;
      });

      // If approved, update balance
      let updatedBalances = state.balances;
      if (status === 'approved' && request) {
        updatedBalances = state.balances.map((balance) => {
          if (
            balance.userId === request.userId &&
            balance.leaveTypeId === request.leaveTypeId
          ) {
            return {
              ...balance,
              usedDays: balance.usedDays + request.days,
              remainingDays: balance.remainingDays - request.days,
            };
          }
          return balance;
        });
      }

      return {
        leaveRequests: updatedRequests,
        balances: updatedBalances,
      };
    });
  },
  
  updateBalance: (userId, leaveTypeId, days) => {
    set((state) => {
      const updatedBalances = state.balances.map((balance) => {
        if (balance.userId === userId && balance.leaveTypeId === leaveTypeId) {
          return {
            ...balance,
            usedDays: balance.usedDays + days,
            remainingDays: balance.remainingDays - days,
          };
        }
        return balance;
      });
      
      return { balances: updatedBalances };
    });
  },
  
  addLeaveType: (leaveType) => {
    const newLeaveType: LeaveType = {
      ...leaveType,
      id: Date.now().toString(),
    };
    
    set((state) => ({
      leaveTypes: [...state.leaveTypes, newLeaveType],
    }));
  },
  
  updateLeaveType: (id, leaveType) => {
    set((state) => ({
      leaveTypes: state.leaveTypes.map((lt) =>
        lt.id === id ? { ...lt, ...leaveType } : lt
      ),
    }));
  },
  
  deleteLeaveType: (id) => {
    set((state) => ({
      leaveTypes: state.leaveTypes.filter((lt) => lt.id !== id),
    }));
  },
  
  addUser: (user) => {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
    };
    
    set((state) => ({
      users: [...state.users, newUser],
    }));
  },
  
  updateUser: (id, user) => {
    set((state) => ({
      users: state.users.map((u) => (u.id === id ? { ...u, ...user } : u)),
    }));
  },
  
  deleteUser: (id) => {
    set((state) => ({
      users: state.users.filter((u) => u.id !== id),
    }));
  },
  
  showToast: (message, type = 'info') => {
    set({ toast: { message, type } });
    setTimeout(() => {
      set({ toast: null });
    }, 3000);
  },
  
  hideToast: () => set({ toast: null }),
}));

