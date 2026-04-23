'use client';

import React, { useState } from 'react';
import { Hash, Layers, BookOpen, Flag, Loader2 } from 'lucide-react';
import { updateStudent, type StudentProfile } from '@/lib/auth';
import { toast } from 'sonner';

interface ProfileCardProps {
  student: StudentProfile;
  onUpdate: () => void;
}

export default function ProfileCard({ student, onUpdate }: ProfileCardProps) {
  const [proxyFlag, setProxyFlag] = useState(student.proxyFlag);
  const [saving, setSaving] = useState(false);

  const handleProxyChange = async (checked: boolean) => {
    setProxyFlag(checked);
    setSaving(true);
    // BACKEND INTEGRATION POINT: Update Firestore doc for student proxyFlag field
    await new Promise(r => setTimeout(r, 500));
    updateStudent(student.id, { proxyFlag: checked });
    setSaving(false);
    toast.success(checked ? 'Proxy flag marked.' : 'Proxy flag removed.');
    onUpdate();
  };

  const getBranchColor = (branch: string) => {
    if (branch === 'AIML') return 'bg-blue-100 text-blue-700';
    if (branch === 'IT1') return 'bg-green-100 text-green-700';
    return 'bg-orange-100 text-orange-700';
  };

  const initials = student.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bg-white rounded-2xl card-shadow overflow-hidden">
      {/* Card top accent */}
      <div className="h-1.5 bg-gradient-to-r from-purple-600 via-purple-400 to-purple-200" />

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow">
            <span className="text-white text-xl font-bold">{initials}</span>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h2 className="text-lg font-bold text-gray-800 leading-tight">{student.fullName}</h2>
                <p className="text-sm text-gray-500 mt-0.5">Student Profile</p>
              </div>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${getBranchColor(student.branch)}`}>
                {student.branch}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2">
                <Hash size={14} className="text-purple-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 leading-none mb-0.5">Enrollment</p>
                  <p className="text-sm font-semibold text-gray-700 font-mono">{student.enrollmentNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen size={14} className="text-purple-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 leading-none mb-0.5">Semester</p>
                  <p className="text-sm font-semibold text-gray-700">Sem {student.semester}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Layers size={14} className="text-purple-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 leading-none mb-0.5">Branch</p>
                  <p className="text-sm font-semibold text-gray-700">{student.branch}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Proxy Flag */}
        <div className="mt-4 pt-4 border-t border-purple-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flag size={15} className={proxyFlag ? 'text-red-500' : 'text-gray-400'} />
            <div>
              <p className="text-sm font-medium text-gray-700">Proxy Flag</p>
              <p className="text-xs text-gray-400">Mark if attendance was recorded via proxy</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saving && <Loader2 size={14} className="animate-spin text-purple-400" />}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={proxyFlag}
                onChange={e => handleProxyChange(e.target.checked)}
                className="sr-only peer"
                aria-label="Proxy flag toggle"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500 transition-colors duration-200" />
            </label>
          </div>
        </div>

        {proxyFlag && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 animate-fade-in">
            <Flag size={13} className="text-red-500" />
            <p className="text-xs text-red-700 font-medium">Proxy attendance flagged — this will be reviewed by your instructor.</p>
          </div>
        )}
      </div>
    </div>
  );
}