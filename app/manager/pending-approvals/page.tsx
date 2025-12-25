'use client';

import { useStore } from '@/lib/store/useStore';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { formatDate } from '@/lib/utils';

export default function PendingApprovalsPage() {
  const currentUser = useStore((state) => state.currentUser);
  const leaveRequests = useStore((state) => state.leaveRequests);
  const updateLeaveRequestStatus = useStore((state) => state.updateLeaveRequestStatus);
  const showToast = useStore((state) => state.showToast);

  const pendingRequests = leaveRequests.filter((req) => req.status === 'pending');

  const handleApprove = (id: string) => {
    if (currentUser) {
      updateLeaveRequestStatus(id, 'approved', currentUser.name);
      showToast('Leave request approved successfully!', 'success');
    }
  };

  const handleReject = (id: string) => {
    if (currentUser) {
      updateLeaveRequestStatus(id, 'rejected', currentUser.name);
      showToast('Leave request rejected', 'info');
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Pending Approvals
            </h1>

            {pendingRequests.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pendingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500"
                  >
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {request.userName}
                      </h3>
                      <p className="text-sm text-gray-600">{request.leaveTypeName}</p>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="text-sm">
                        <span className="font-medium text-gray-700">Dates: </span>
                        <span className="text-gray-600">
                          {formatDate(request.startDate)} - {formatDate(request.endDate)}
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium text-gray-700">Days: </span>
                        <span className="text-gray-600">{request.days} days</span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium text-gray-700">Reason: </span>
                        <p className="text-gray-600 mt-1">{request.reason}</p>
                      </div>
                      <div className="text-xs text-gray-500">
                        Submitted: {formatDate(request.submittedAt)}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="flex-1 bg-[#1BAE61] hover:bg-[#159950] text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg">No pending approvals</p>
                <p className="text-gray-400 text-sm mt-2">
                  All leave requests have been processed
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

