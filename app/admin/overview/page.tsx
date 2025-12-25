'use client';

import { useStore } from '@/lib/store/useStore';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

export default function OverviewPage() {
  const users = useStore((state) => state.users);
  const leaveRequests = useStore((state) => state.leaveRequests);
  const leaveTypes = useStore((state) => state.leaveTypes);

  const stats = {
    totalUsers: users.length,
    totalLeaveTypes: leaveTypes.length,
    pendingRequests: leaveRequests.filter((req) => req.status === 'pending').length,
    approvedRequests: leaveRequests.filter((req) => req.status === 'approved').length,
    rejectedRequests: leaveRequests.filter((req) => req.status === 'rejected').length,
    totalRequests: leaveRequests.length,
    employees: users.filter((u) => u.role === 'employee').length,
    managers: users.filter((u) => u.role === 'manager').length,
    admins: users.filter((u) => u.role === 'admin').length,
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">System Overview</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-[#1BAE61]">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Total Users</h3>
                <div className="text-3xl font-bold text-[#1BAE61]">
                  {stats.totalUsers}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Leave Types</h3>
                <div className="text-3xl font-bold text-blue-500">
                  {stats.totalLeaveTypes}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Pending Requests
                </h3>
                <div className="text-3xl font-bold text-yellow-500">
                  {stats.pendingRequests}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <h3 className="text-sm font-medium text-gray-600 mb-2">
                  Total Requests
                </h3>
                <div className="text-3xl font-bold text-purple-500">
                  {stats.totalRequests}
                </div>
              </div>
            </div>

            {/* Request Status Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Request Status
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Approved</span>
                    <span className="font-semibold text-[#1BAE61]">
                      {stats.approvedRequests}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Pending</span>
                    <span className="font-semibold text-yellow-500">
                      {stats.pendingRequests}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Rejected</span>
                    <span className="font-semibold text-red-500">
                      {stats.rejectedRequests}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">User Roles</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Employees</span>
                    <span className="font-semibold text-gray-800">
                      {stats.employees}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Managers</span>
                    <span className="font-semibold text-gray-800">
                      {stats.managers}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Admins</span>
                    <span className="font-semibold text-gray-800">{stats.admins}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">
                    Manage leave types, users, and view system statistics from the admin
                    panel.
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Recent Leave Requests
              </h2>
              {leaveRequests.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-[#F2F2F2]">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                          Employee
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                          Leave Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                          Days
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {leaveRequests
                        .slice()
                        .sort(
                          (a, b) =>
                            new Date(b.submittedAt).getTime() -
                            new Date(a.submittedAt).getTime()
                        )
                        .slice(0, 10)
                        .map((request) => (
                          <tr key={request.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {request.userName}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {request.leaveTypeName}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {request.days} days
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                  request.status === 'approved'
                                    ? 'bg-green-100 text-green-800'
                                    : request.status === 'rejected'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}
                              >
                                {request.status.charAt(0).toUpperCase() +
                                  request.status.slice(1)}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500">No leave requests found</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

