'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store/useStore';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

export default function LeaveTypesPage() {
  const leaveTypes = useStore((state) => state.leaveTypes);
  const addLeaveType = useStore((state) => state.addLeaveType);
  const updateLeaveType = useStore((state) => state.updateLeaveType);
  const deleteLeaveType = useStore((state) => state.deleteLeaveType);
  const showToast = useStore((state) => state.showToast);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    maxDays: 0,
    description: '',
  });

  const handleAdd = () => {
    if (!formData.name || formData.maxDays <= 0) {
      showToast('Please fill in all fields correctly', 'error');
      return;
    }

    addLeaveType(formData);
    showToast('Leave type added successfully!', 'success');
    setFormData({ name: '', maxDays: 0, description: '' });
    setIsAdding(false);
  };

  const handleEdit = (id: string) => {
    const leaveType = leaveTypes.find((lt) => lt.id === id);
    if (leaveType) {
      setFormData({
        name: leaveType.name,
        maxDays: leaveType.maxDays,
        description: leaveType.description,
      });
      setEditingId(id);
      setIsAdding(false);
    }
  };

  const handleUpdate = () => {
    if (!formData.name || formData.maxDays <= 0 || !editingId) {
      showToast('Please fill in all fields correctly', 'error');
      return;
    }

    updateLeaveType(editingId, formData);
    showToast('Leave type updated successfully!', 'success');
    setFormData({ name: '', maxDays: 0, description: '' });
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this leave type?')) {
      deleteLeaveType(id);
      showToast('Leave type deleted successfully!', 'success');
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', maxDays: 0, description: '' });
    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Manage Leave Types</h1>
              {!isAdding && !editingId && (
                <button
                  onClick={() => setIsAdding(true)}
                  className="bg-[#1BAE61] hover:bg-[#159950] text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  + Add Leave Type
                </button>
              )}
            </div>

            {(isAdding || editingId) && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  {editingId ? 'Edit Leave Type' : 'Add New Leave Type'}
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1BAE61] focus:border-transparent"
                      placeholder="e.g., Casual Leave"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Days *
                    </label>
                    <input
                      type="number"
                      value={formData.maxDays}
                      onChange={(e) =>
                        setFormData({ ...formData, maxDays: parseInt(e.target.value) || 0 })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1BAE61] focus:border-transparent"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1BAE61] focus:border-transparent"
                      placeholder="Description of the leave type"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={editingId ? handleUpdate : handleAdd}
                      className="bg-[#1BAE61] hover:bg-[#159950] text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      {editingId ? 'Update' : 'Add'}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-[#F2F2F2]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                        Max Days
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {leaveTypes.map((type) => (
                      <tr key={type.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {type.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{type.maxDays} days</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{type.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => handleEdit(type.id)}
                            className="text-[#1BAE61] hover:text-[#159950] mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(type.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

