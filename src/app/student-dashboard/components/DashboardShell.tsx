'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Toaster } from 'sonner';
import { getCurrentStudent, seedDemoStudent, type StudentProfile } from '@/lib/auth';
import DashboardHeader from './DashboardHeader';
import ProfileCard from './ProfileCard';
import AttendanceSection from './AttendanceSection';
import AssignmentsSection from './AssignmentsSection';
import MarksSection from './MarksSection';
import FeedbackSection from './FeedbackSection';
import DashboardSkeleton from './DashboardSkeleton';

export default function DashboardShell() {
  const router = useRouter();
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshStudent = () => {
    const s = getCurrentStudent();
    if (s) setStudent({ ...s });
  };

  useEffect(() => {
    seedDemoStudent();
    const s = getCurrentStudent();
    if (!s) {
      router.replace('/login');
      return;
    }
    setStudent(s);
    setLoading(false);
  }, [router]);

  if (loading || !student) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-[#f3e5f5]">
      <Toaster position="bottom-right" richColors />
      <DashboardHeader studentName={student.fullName} />

      <main className="max-w-screen-lg mx-auto px-4 sm:px-6 py-6 space-y-5">
        <ProfileCard student={student} onUpdate={refreshStudent} />
        <AttendanceSection attendance={student.attendance} />
        <AssignmentsSection assignments={student.assignments} studentId={student.id} onUpdate={refreshStudent} />
        <MarksSection marks={student.marks} />
        <FeedbackSection studentId={student.id} onUpdate={refreshStudent} />
      </main>

      <footer className="text-center text-xs text-purple-400 py-6">
        DevOpsDash © 2026 · Fundamental of DevOps — AIML / IT1 / IT2
      </footer>
    </div>
  );
}