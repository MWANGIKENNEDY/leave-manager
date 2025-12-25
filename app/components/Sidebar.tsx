'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/lib/store/useStore';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const pathname = usePathname();
  const currentRole = useStore((state) => state.currentRole);

  const employeeLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/apply-leave', label: 'Apply Leave', icon: '📝' },
    { href: '/my-leaves', label: 'My Leaves', icon: '📅' },
  ];

  const managerLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/manager/pending-approvals', label: 'Pending Approvals', icon: '✅' },
    { href: '/manager/team-calendar', label: 'Team Calendar', icon: '📅' },
  ];

  const adminLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/admin/leave-types', label: 'Leave Types', icon: '📋' },
    { href: '/admin/users', label: 'Users', icon: '👥' },
    { href: '/admin/overview', label: 'System Overview', icon: '📈' },
  ];

  const links =
    currentRole === 'employee'
      ? employeeLinks
      : currentRole === 'manager'
      ? managerLinks
      : adminLinks;

  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen border-r border-gray-200">
      <div className="p-4">
        <nav className="space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                  isActive
                    ? 'bg-[#1BAE61] text-white'
                    : 'text-gray-700 hover:bg-[#F2F2F2]'
                )}
              >
                <span className="text-xl">{link.icon}</span>
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

