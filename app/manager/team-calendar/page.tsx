'use client';

import { useStore } from '@/lib/store/useStore';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { formatDate } from '@/lib/utils';

export default function TeamCalendarPage() {
  const leaveRequests = useStore((state) => state.leaveRequests);
  const users = useStore((state) => state.users);

  const approvedLeaves = leaveRequests
    .filter((req) => req.status === 'approved')
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const getUpcomingLeaves = () => {
    const today = new Date();
    return approvedLeaves.filter((leave) => new Date(leave.endDate) >= today);
  };

  const upcomingLeaves = getUpcomingLeaves();

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Team Calendar</h1>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Upcoming Approved Leaves
              </h2>

              {upcomingLeaves.length > 0 ? (
                <div className="space-y-4">
                  {upcomingLeaves.map((leave) => {
                    const user = users.find((u) => u.id === leave.userId);
                    return (
                      <div
                        key={leave.id}
                        className="flex items-center justify-between p-4 bg-[#F2F2F2] rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-[#1BAE61] rounded-full flex items-center justify-center text-white font-semibold">
                            {user?.name.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div>
                            <div className="font-medium text-gray-800">
                              {leave.userName}
                            </div>
                            <div className="text-sm text-gray-600">
                              {user?.department || 'N/A'}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-gray-800">
                            {leave.leaveTypeName}
                          </div>
                          <div className="text-sm text-gray-600">
                            {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                          </div>
                          <div className="text-xs text-[#1BAE61] font-medium mt-1">
                            {leave.days} days
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-500">No upcoming approved leaves</p>
              )}
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                All Approved Leaves
              </h2>

              {approvedLeaves.length > 0 ? (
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
                          Date Range
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                          Days
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                          Approved By
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {approvedLeaves.map((leave) => (
                        <tr key={leave.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {leave.userName}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {leave.leaveTypeName}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{leave.days} days</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {leave.reviewedBy || 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500">No approved leaves found</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

