'use client';

import React, { useState } from 'react';
import { CalendarDays, ChevronDown, ChevronUp, CheckCircle2, XCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import type { AttendanceData } from '@/lib/auth';

interface AttendanceSectionProps {
  attendance: AttendanceData;
}

export default function AttendanceSection({ attendance }: AttendanceSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const { totalDays, presentDays, details } = attendance;
  const percentage = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;
  const progressWidth = Math.min(percentage, 100);

  const getStatusColor = () => {
    if (percentage >= 85) return { bar: 'bg-green-500', text: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200' };
    if (percentage >= 75) return { bar: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' };
    return { bar: 'bg-red-500', text: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const colors = getStatusColor();

  const getAttendanceMessage = () => {
    if (totalDays === 0) return 'No classes recorded yet for this semester.';
    if (percentage >= 85) return 'Great attendance! You are well above the required 75%.';
    if (percentage >= 75) return 'Attendance is acceptable but try to attend more classes.';
    return 'Attendance is below 75%. You may be detained from exams.';
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="bg-white rounded-2xl card-shadow overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-purple-600 via-purple-400 to-purple-200" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center">
              <CalendarDays size={17} className="text-purple-600" />
            </div>
            <h3 className="text-base font-bold text-gray-800">Attendance Progress</h3>
          </div>
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${colors.bg} ${colors.border} border ${colors.text}`}>
            {percentage >= 75 ? <TrendingUp size={12} /> : <AlertTriangle size={12} />}
            {percentage >= 75 ? 'On Track' : 'At Risk'}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-medium text-gray-600 tabular-nums">
              {presentDays} / {totalDays} Days Present
            </span>
            <span className={`text-lg font-bold tabular-nums ${colors.text}`}>
              {percentage.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className={`h-3 rounded-full transition-all duration-700 ease-out ${colors.bar}`}
              style={{ width: `${progressWidth}%` }}
            />
          </div>
          {/* 75% marker */}
          <div className="relative mt-1">
            <div
              className="absolute top-0 w-px h-2 bg-gray-400"
              style={{ left: '75%' }}
            />
            <div
              className="absolute top-3 text-xs text-gray-400 -translate-x-1/2"
              style={{ left: '75%' }}
            >
              75%
            </div>
          </div>
        </div>

        {/* Status Message */}
        <div className={`mt-4 px-3 py-2.5 rounded-xl ${colors.bg} border ${colors.border}`}>
          <p className={`text-xs font-medium ${colors.text}`}>{getAttendanceMessage()}</p>
        </div>

        {/* View Details Toggle */}
        {details.length > 0 && (
          <button
            onClick={() => setExpanded(v => !v)}
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 active:scale-[0.99] text-purple-700 text-sm font-medium transition-all duration-150"
          >
            {expanded ? (
              <>Hide Details <ChevronUp size={15} /></>
            ) : (
              <>View Details <ChevronDown size={15} /></>
            )}
          </button>
        )}

        {/* Expanded Detail Grid */}
        {expanded && details.length > 0 && (
          <div className="mt-4 animate-fade-in">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Attendance Log</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {details.map((d, i) => (
                <div
                  key={`attendance-${d.date}-${i}`}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-medium
                    ${d.status === 'Present' ?'bg-green-50 border-green-200 text-green-700' :'bg-red-50 border-red-200 text-red-600'
                    }`}
                >
                  <span>{formatDate(d.date)}</span>
                  {d.status === 'Present'
                    ? <CheckCircle2 size={14} className="text-green-500" />
                    : <XCircle size={14} className="text-red-400" />
                  }
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} className="text-green-500" />
                Present: {details.filter(d => d.status === 'Present').length}
              </span>
              <span className="flex items-center gap-1">
                <XCircle size={12} className="text-red-400" />
                Absent: {details.filter(d => d.status === 'Absent').length}
              </span>
            </div>
          </div>
        )}

        {totalDays === 0 && (
          <div className="mt-4 text-center py-6">
            <CalendarDays size={32} className="text-purple-200 mx-auto mb-2" />
            <p className="text-sm text-gray-400">No attendance records yet.</p>
            <p className="text-xs text-gray-300 mt-1">Classes will appear here once recorded by your instructor.</p>
          </div>
        )}
      </div>
    </div>
  );
}