'use client';

import { useStore } from '@/lib/store/useStore';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const currentUser = useStore((state) => state.currentUser);
  const currentRole = useStore((state) => state.currentRole);
  const balances = useStore((state) => state.balances);
  const leaveRequests = useStore((state) => state.leaveRequests);

  const userBalances = balances.filter((b) => b.userId === currentUser?.id);
  const upcomingLeaves = leaveRequests
    .filter(
      (req) =>
        req.userId === currentUser?.id &&
        req.status === 'approved' &&
        new Date(req.startDate) >= new Date()
    )
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, 5);

  const getBalanceForType = (leaveTypeId: string) => {
    const balance = userBalances.find((b) => b.leaveTypeId === leaveTypeId);
    return balance || { remainingDays: 0, totalDays: 0, usedDays: 0 };
  };

  const annualBalance = getBalanceForType('1');
  const sickBalance = getBalanceForType('2');
  const maternityBalance = getBalanceForType('3');
  const paternityBalance = getBalanceForType('4');

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Welcome, {currentUser?.name}!
            </h1>

            {/* Leave Balance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-[#1BAE61]">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Annual Leave
                </h3>
                <div className="text-3xl font-bold text-[#1BAE61]">
                  {annualBalance.remainingDays}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  of {annualBalance.totalDays} days
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Sick Leave
                </h3>
                <div className="text-3xl font-bold text-blue-500">
                  {sickBalance.remainingDays}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  of {sickBalance.totalDays} days
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Maternity Leave
                </h3>
                <div className="text-3xl font-bold text-pink-500">
                  {maternityBalance.remainingDays}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  of {maternityBalance.totalDays} days
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Paternity Leave
                </h3>
                <div className="text-3xl font-bold text-purple-500">
                  {paternityBalance.remainingDays}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  of {paternityBalance.totalDays} days
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Pending Requests
                </h3>
                <div className="text-3xl font-bold text-orange-500">
                  {
                    leaveRequests.filter(
                      (req) =>
                        req.userId === currentUser?.id && req.status === 'pending'
                    ).length
                  }
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Approved Requests
                </h3>
                <div className="text-3xl font-bold text-[#1BAE61]">
                  {
                    leaveRequests.filter(
                      (req) =>
                        req.userId === currentUser?.id && req.status === 'approved'
                    ).length
                  }
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Total Requests
                </h3>
                <div className="text-3xl font-bold text-gray-700">
                  {
                    leaveRequests.filter((req) => req.userId === currentUser?.id)
                      .length
                  }
                </div>
              </div>
            </div>

            {/* Upcoming Leaves */}
            {currentRole === 'employee' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Upcoming Leaves
                </h2>
                {upcomingLeaves.length > 0 ? (
                  <div className="space-y-3">
                    {upcomingLeaves.map((leave) => (
                      <div
                        key={leave.id}
                        className="flex items-center justify-between p-4 bg-[#F2F2F2] rounded-lg"
                      >
                        <div>
                          <div className="font-medium text-gray-800">
                            {leave.leaveTypeName}
                          </div>
                          <div className="text-sm text-gray-600">
                            {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                          </div>
                        </div>
                        <div className="text-sm font-medium text-[#1BAE61]">
                          {leave.days} days
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No upcoming leaves scheduled</p>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

