'use client';

import React from 'react';
import { Award, TrendingUp } from 'lucide-react';
import type { MarksData } from '@/lib/auth';

interface MarksSectionProps {
  marks: MarksData;
}

interface MarkRow {
  id: string;
  label: string;
  value: number;
  outOf: number;
  color: string;
  bgColor: string;
}

export default function MarksSection({ marks }: MarksSectionProps) {
  const total = marks.midTerm + marks.endSem + marks.practical + marks.cap;
  const maxTotal = 115;
  const totalPercent = (total / maxTotal) * 100;

  const markRows: MarkRow[] = [
    { id: 'mark-midterm', label: 'Mid Term', value: marks.midTerm, outOf: 30, color: 'bg-purple-500', bgColor: 'bg-purple-50' },
    { id: 'mark-endsem', label: 'End Semester', value: marks.endSem, outOf: 60, color: 'bg-blue-500', bgColor: 'bg-blue-50' },
    { id: 'mark-practical', label: 'Practical', value: marks.practical, outOf: 15, color: 'bg-green-500', bgColor: 'bg-green-50' },
    { id: 'mark-cap', label: 'CAP', value: marks.cap, outOf: 10, color: 'bg-amber-500', bgColor: 'bg-amber-50' },
  ];

  const getGrade = () => {
    if (total === 0) return { grade: 'N/A', label: 'Not Yet Graded', color: 'text-gray-400' };
    const pct = (total / maxTotal) * 100;
    if (pct >= 90) return { grade: 'O', label: 'Outstanding', color: 'text-green-600' };
    if (pct >= 75) return { grade: 'A+', label: 'Excellent', color: 'text-green-500' };
    if (pct >= 65) return { grade: 'A', label: 'Very Good', color: 'text-blue-600' };
    if (pct >= 55) return { grade: 'B+', label: 'Good', color: 'text-blue-500' };
    if (pct >= 45) return { grade: 'B', label: 'Average', color: 'text-amber-600' };
    return { grade: 'F', label: 'Fail', color: 'text-red-600' };
  };

  const grade = getGrade();

  return (
    <div className="bg-white rounded-2xl card-shadow overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-purple-600 via-purple-400 to-purple-200" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center">
              <Award size={17} className="text-purple-600" />
            </div>
            <h3 className="text-base font-bold text-gray-800">Mid / End Sem Marks</h3>
          </div>
          <div className="text-right">
            <p className={`text-2xl font-bold tabular-nums ${grade.color}`}>{grade.grade}</p>
            <p className="text-xs text-gray-400">{grade.label}</p>
          </div>
        </div>

        {/* Mark Rows */}
        <div className="space-y-3 mb-5">
          {markRows.map(row => {
            const rowPct = row.outOf > 0 ? (row.value / row.outOf) * 100 : 0;
            return (
              <div key={row.id} className={`rounded-xl p-3.5 ${row.bgColor}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{row.label}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-bold tabular-nums text-gray-800">{row.value}</span>
                    <span className="text-xs text-gray-400">/ {row.outOf}</span>
                  </div>
                </div>
                <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full ${row.color} transition-all duration-700 ease-out`}
                    style={{ width: `${rowPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Total */}
        <div className="rounded-xl bg-purple-600 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-xs font-medium uppercase tracking-wide">Total Score</p>
              <div className="flex items-end gap-1.5 mt-1">
                <span className="text-3xl font-bold text-white tabular-nums">{total}</span>
                <span className="text-purple-300 text-sm mb-1">/ {maxTotal}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-purple-200 text-xs mb-1">
                <TrendingUp size={12} />
                Percentage
              </div>
              <p className="text-2xl font-bold text-white tabular-nums">
                {totalPercent.toFixed(1)}%
              </p>
            </div>
          </div>
          <div className="mt-3 w-full bg-purple-800/50 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 rounded-full bg-purple-200 transition-all duration-700 ease-out"
              style={{ width: `${Math.min(totalPercent, 100)}%` }}
            />
          </div>
        </div>

        {total === 0 && (
          <p className="text-center text-xs text-gray-400 mt-3">
            Marks will appear here once your instructor enters them.
          </p>
        )}
      </div>
    </div>
  );
}