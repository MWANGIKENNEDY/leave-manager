'use client';

import { useStore } from '@/lib/store/useStore';

export default function RoleSwitcher() {
  const currentRole = useStore((state) => state.currentRole);
  const setCurrentRole = useStore((state) => state.setCurrentRole);

  return (
    <div className="relative">
      <select
        value={currentRole}
        onChange={(e) => setCurrentRole(e.target.value as 'employee' | 'manager' | 'admin')}
        className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 hover:border-[#1BAE61] focus:outline-none focus:ring-2 focus:ring-[#1BAE61] focus:border-transparent cursor-pointer"
      >
        <option value="employee">Employee</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <svg
          className="fill-current h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
        >
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
}

