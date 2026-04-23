'use client';

import React, { useState } from 'react';
import { ClipboardList, CheckCircle2, Clock, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { updateStudent, getCurrentStudent, type Assignment } from '@/lib/auth';
import { toast } from 'sonner';

interface AssignmentsSectionProps {
  assignments: Assignment[];
  studentId: string;
  onUpdate: () => void;
}

export default function AssignmentsSection({ assignments, studentId, onUpdate }: AssignmentsSectionProps) {
  const [submitting, setSubmitting] = useState<string | null>(null);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const isOverdue = (deadline: string, status: string) => {
    if (status === 'Submitted') return false;
    return new Date(deadline) < new Date();
  };

  const getDaysRemaining = (deadline: string) => {
    const diff = new Date(deadline).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  const handleMarkSubmitted = async (assignId: string) => {
    setSubmitting(assignId);
    // BACKEND INTEGRATION POINT: Update Firestore assignment status for this student
    await new Promise(r => setTimeout(r, 700));
    const student = getCurrentStudent();
    if (student) {
      const updatedAssignments = student.assignments.map(a =>
        a.id === assignId
          ? { ...a, status: 'Submitted' as const, submittedAt: new Date().toISOString().split('T')[0] }
          : a
      );
      updateStudent(studentId, { assignments: updatedAssignments });
    }
    setSubmitting(null);
    toast.success('Assignment marked as submitted!');
    onUpdate();
  };

  const submittedCount = assignments.filter(a => a.status === 'Submitted').length;

  return (
    <div className="bg-white rounded-2xl card-shadow overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-purple-600 via-purple-400 to-purple-200" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center">
              <ClipboardList size={17} className="text-purple-600" />
            </div>
            <h3 className="text-base font-bold text-gray-800">Assignment Submissions</h3>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-semibold">
            <CheckCircle2 size={12} />
            {submittedCount} / {assignments.length} Done
          </div>
        </div>

        {/* Progress mini bar */}
        <div className="mb-4 w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="h-1.5 rounded-full bg-purple-500 transition-all duration-500"
            style={{ width: `${assignments.length > 0 ? (submittedCount / assignments.length) * 100 : 0}%` }}
          />
        </div>

        {/* Assignment List */}
        <div className="space-y-3">
          {assignments.map((assignment) => {
            const overdue = isOverdue(assignment.deadline, assignment.status);
            const daysLeft = getDaysRemaining(assignment.deadline);

            return (
              <div
                key={assignment.id}
                className={`rounded-xl border p-4 transition-all duration-150
                  ${assignment.status === 'Submitted' ?'bg-green-50 border-green-200'
                    : overdue
                    ? 'bg-red-50 border-red-200' :'bg-gray-50 border-gray-200'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2">
                      {assignment.status === 'Submitted' ? (
                        <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                      ) : overdue ? (
                        <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Clock size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                      )}
                      <p className="text-sm font-medium text-gray-800 leading-snug">{assignment.title}</p>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3 ml-6">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar size={11} />
                        Deadline: {formatDate(assignment.deadline)}
                      </span>
                      {assignment.status === 'Submitted' && assignment.submittedAt && (
                        <span className="text-xs text-green-600">
                          Submitted on {formatDate(assignment.submittedAt)}
                        </span>
                      )}
                      {assignment.status === 'Pending' && !overdue && daysLeft >= 0 && (
                        <span className={`text-xs font-medium ${daysLeft <= 3 ? 'text-amber-600' : 'text-gray-500'}`}>
                          {daysLeft === 0 ? 'Due today' : `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left`}
                        </span>
                      )}
                      {overdue && (
                        <span className="text-xs font-semibold text-red-600">Overdue</span>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0 flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold
                      ${assignment.status === 'Submitted' ?'bg-green-100 text-green-700'
                        : overdue
                        ? 'bg-red-100 text-red-700' :'bg-gray-200 text-gray-600'
                      }`}>
                      {assignment.status === 'Submitted' ? (
                        <><CheckCircle2 size={10} /> Submitted</>
                      ) : (
                        <><Clock size={10} /> Pending</>
                      )}
                    </span>

                    {assignment.status === 'Pending' && (
                      <button
                        onClick={() => handleMarkSubmitted(assignment.id)}
                        disabled={submitting === assignment.id}
                        className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 active:scale-[0.97] text-white text-xs font-medium transition-all duration-150 flex items-center gap-1 disabled:opacity-60"
                      >
                        {submitting === assignment.id ? (
                          <Loader2 size={11} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={11} />
                        )}
                        Mark Done
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}