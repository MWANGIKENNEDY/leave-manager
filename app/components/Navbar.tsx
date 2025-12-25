'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store/useStore';
import RoleSwitcher from './RoleSwitcher';

export default function Navbar() {
  const currentUser = useStore((state) => state.currentUser);
  const currentRole = useStore((state) => state.currentRole);

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-[#1BAE61]">SafLeave</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              <span className="font-medium">{currentUser?.name}</span>
              <span className="mx-2">•</span>
              <span className="capitalize">{currentRole}</span>
            </div>
            <RoleSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}

