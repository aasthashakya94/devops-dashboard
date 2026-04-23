'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Terminal, LogOut, Loader2 } from 'lucide-react';
import { logoutStudent } from '@/lib/auth';
import { toast } from 'sonner';

interface DashboardHeaderProps {
  studentName: string;
}

export default function DashboardHeader({ studentName }: DashboardHeaderProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    // BACKEND INTEGRATION POINT: Replace with Firebase Auth signOut()
    await new Promise(r => setTimeout(r, 600));
    logoutStudent();
    toast.success('Logged out successfully.');
    setTimeout(() => router.push('/login'), 500);
  };

  const initials = studentName
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="bg-purple-600 shadow-lg">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 py-0">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/20">
              <Terminal size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-base leading-tight">My DevOps Status</h1>
              <p className="text-purple-200 text-xs">Fundamental of DevOps</p>
            </div>
          </div>

          {/* Right: Avatar + Logout */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-400 flex items-center justify-center text-white text-xs font-bold">
                {initials}
              </div>
              <span className="text-white text-sm font-medium max-w-[140px] truncate">{studentName}</span>
            </div>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 active:scale-[0.97] text-white text-sm font-medium transition-all duration-150 disabled:opacity-60"
            >
              {loggingOut ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <LogOut size={15} />
              )}
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}