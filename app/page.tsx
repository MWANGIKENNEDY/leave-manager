'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store/useStore';

export default function LoginPage() {
  const router = useRouter();
  const setCurrentUser = useStore((state) => state.setCurrentUser);
  const users = useStore((state) => state.users);

  const handleLogin = (userEmail: string) => {
    const user = users.find((u) => u.email === userEmail);
    if (user) {
      setCurrentUser(user);
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F2F2] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#1BAE61] mb-2">SafLeave</h1>
          <p className="text-gray-600">Leave Management System</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-gray-600 mb-4 text-center">
            Select a user to login (Demo Mode)
          </p>
          
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => handleLogin(user.email)}
              className="w-full bg-[#1BAE61] hover:bg-[#159950] text-white font-medium py-3 px-4 rounded-lg transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-sm opacity-90">{user.email}</div>
                </div>
                <span className="text-xs bg-white text-[#1BAE61] px-2 py-1 rounded capitalize">
                  {user.role}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 text-center text-xs text-gray-500">
          This is a demo application with dummy data
        </div>
      </div>
    </div>
  );
}
