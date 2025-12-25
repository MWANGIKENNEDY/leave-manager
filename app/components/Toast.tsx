'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store/useStore';

export default function Toast() {
  const toast = useStore((state) => state.toast);
  const hideToast = useStore((state) => state.hideToast);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        hideToast();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, hideToast]);

  if (!toast) return null;

  const bgColor =
    toast.type === 'success'
      ? 'bg-[#1BAE61]'
      : toast.type === 'error'
      ? 'bg-red-500'
      : 'bg-blue-500';

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-5">
      <div
        className={`${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 min-w-[300px]`}
      >
        <span>{toast.message}</span>
        <button
          onClick={hideToast}
          className="ml-auto text-white hover:text-gray-200"
        >
          ×
        </button>
      </div>
    </div>
  );
}

