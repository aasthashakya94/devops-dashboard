'use client';

import React, { useState } from 'react';
import { MessageSquare, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { updateStudent, getCurrentStudent } from '@/lib/auth';
import { toast } from 'sonner';

interface FeedbackSectionProps {
  studentId: string;
  onUpdate: () => void;
}

const MAX_WORDS = 50;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export default function FeedbackSection({ studentId, onUpdate }: FeedbackSectionProps) {
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const wordCount = feedback.trim() === '' ? 0 : countWords(feedback);
  const isOverLimit = wordCount > MAX_WORDS;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    const words = val.trim() === '' ? 0 : countWords(val);
    if (words <= MAX_WORDS + 5) {
      setFeedback(val);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim() || isOverLimit) return;
    setLoading(true);
    // BACKEND INTEGRATION POINT: Save feedback to Firestore feedbacks subcollection
    await new Promise(r => setTimeout(r, 800));
    const student = getCurrentStudent();
    if (student) {
      updateStudent(studentId, {
        feedbacks: [...(student.feedbacks || []), feedback.trim()],
      });
    }
    setLoading(false);
    setSubmitted(true);
    setFeedback('');
    toast.success('Feedback submitted successfully!');
    onUpdate();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-white rounded-2xl card-shadow overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-purple-600 via-purple-400 to-purple-200" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center">
            <MessageSquare size={17} className="text-purple-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-800">Course Feedback</h3>
            <p className="text-xs text-gray-400">Share your suggestions with the instructor</p>
          </div>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8 animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-3">
              <CheckCircle2 size={24} className="text-green-500" />
            </div>
            <p className="text-sm font-semibold text-gray-700">Thank you for your feedback!</p>
            <p className="text-xs text-gray-400 mt-1">Your suggestion has been recorded.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <textarea
                value={feedback}
                onChange={handleChange}
                placeholder="Share your suggestion here (Max 50 words) — e.g. I would like more hands-on labs for Kubernetes..."
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-150 outline-none resize-none
                  ${isOverLimit
                    ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/30 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                  }`}
              />
              <div className={`absolute bottom-3 right-3 text-xs font-medium tabular-nums
                ${isOverLimit ? 'text-red-500' : wordCount > 40 ? 'text-amber-500' : 'text-gray-400'}`}>
                {wordCount} / {MAX_WORDS}
              </div>
            </div>

            {isOverLimit && (
              <p className="mt-1 text-xs text-red-600">
                Please keep your feedback under {MAX_WORDS} words.
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !feedback.trim() || isOverLimit}
              className="mt-3 w-full sm:w-auto px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ minHeight: '42px', minWidth: '160px' }}
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Submit Feedback
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}