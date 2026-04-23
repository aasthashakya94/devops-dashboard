'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import {
  User, BookOpen, Hash, Layers, Mail, Lock, Eye, EyeOff,
  AlertCircle, AlertTriangle, Loader2, CheckCircle2, ArrowLeft,
  Terminal,
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { registerStudent } from '@/lib/auth';

interface RegistrationFormData {
  fullName: string;
  enrollmentNumber: string;
  semester: string;
  branch: 'IT1' | 'IT2' | 'AIML';
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegistrationForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegistrationFormData>();

  const passwordValue = watch('password');

  const onSubmit = async (data: RegistrationFormData) => {
    setLoading(true);
    setServerError('');
    // BACKEND INTEGRATION POINT: Replace with Firebase createUserWithEmailAndPassword + Firestore doc set
    await new Promise(r => setTimeout(r, 1000));
    const result = registerStudent({
      fullName: data.fullName,
      enrollmentNumber: data.enrollmentNumber,
      semester: data.semester,
      branch: data.branch,
      email: data.email,
      password: data.password,
    });
    setLoading(false);
    if (result.success) {
      setSuccess(true);
      toast.success('Registration successful! Redirecting to login...');
      setTimeout(() => router.push('/login'), 1800);
    } else {
      setServerError(result.error || 'Registration failed. Please try again.');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-[#f3e5f5] to-purple-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl card-shadow-lg p-8 max-w-sm w-full text-center animate-slide-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
            <CheckCircle2 size={32} className="text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Registration Complete!</h2>
          <p className="text-sm text-gray-500">Your account has been created successfully. Redirecting to login...</p>
          <div className="mt-4 flex justify-center">
            <Loader2 size={20} className="animate-spin text-purple-500" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-[#f3e5f5] to-purple-100 flex items-center justify-center px-4 py-10">
      <Toaster position="top-center" richColors />

      <div className="w-full max-w-lg animate-slide-up">
        {/* Logo + Brand */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-600 shadow-lg mb-3">
            <Terminal size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-purple-900 tracking-tight">DevOpsDash</h1>
          <p className="text-sm text-purple-500">Student Registration</p>
        </div>

        <div className="bg-white rounded-2xl card-shadow-lg overflow-hidden">
          {/* Purple header */}
          <div className="bg-purple-600 px-6 py-4">
            <h2 className="text-white font-semibold text-base">Create Your Account</h2>
            <p className="text-purple-200 text-sm mt-0.5">Fundamental of DevOps — AIML / IT1 / IT2</p>
          </div>

          <div className="px-6 py-6">
            {/* Alert Box */}
            <div className="mb-5 flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
              <AlertTriangle size={17} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 font-medium leading-snug">
                Please fill all details carefully and remember your password. It cannot be recovered later.
              </p>
            </div>

            {/* Server Error */}
            {serverError && (
              <div className="mb-4 flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5 animate-fade-in">
                <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700">{serverError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <User size={16} />
                  </div>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="e.g. Arjun Sharma"
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none
                      ${errors.fullName
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('fullName', {
                      required: 'Full name is required',
                      minLength: { value: 3, message: 'Name must be at least 3 characters' },
                    })}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Enrollment Number */}
              <div>
                <label htmlFor="enrollmentNumber" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Enrollment Number <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-gray-400 mb-1.5">Format: e.g. 0801IT221042</p>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <Hash size={16} />
                  </div>
                  <input
                    id="enrollmentNumber"
                    type="text"
                    placeholder="0801IT221042"
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm font-mono transition-all duration-150 outline-none
                      ${errors.enrollmentNumber
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('enrollmentNumber', {
                      required: 'Enrollment number is required',
                      minLength: { value: 6, message: 'Enter a valid enrollment number' },
                    })}
                  />
                </div>
                {errors.enrollmentNumber && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.enrollmentNumber.message}
                  </p>
                )}
              </div>

              {/* Semester + Branch row */}
              <div className="grid grid-cols-2 gap-3">
                {/* Semester */}
                <div>
                  <label htmlFor="semester" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Semester <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none">
                      <BookOpen size={15} />
                    </div>
                    <select
                      id="semester"
                      className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none appearance-none bg-white
                        ${errors.semester
                          ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                        }`}
                      {...register('semester', { required: 'Select semester' })}
                    >
                      <option value="">Select</option>
                      {[1,2,3,4,5,6,7,8].map(s => (
                        <option key={`sem-${s}`} value={String(s)}>Semester {s}</option>
                      ))}
                    </select>
                  </div>
                  {errors.semester && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle size={11} /> {errors.semester.message}
                    </p>
                  )}
                </div>

                {/* Branch */}
                <div>
                  <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Branch <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400 pointer-events-none">
                      <Layers size={15} />
                    </div>
                    <select
                      id="branch"
                      className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none appearance-none bg-white
                        ${errors.branch
                          ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                        }`}
                      {...register('branch', { required: 'Select branch' })}
                    >
                      <option value="">Select</option>
                      <option value="IT1">IT1</option>
                      <option value="IT2">IT2</option>
                      <option value="AIML">AIML</option>
                    </select>
                  </div>
                  {errors.branch && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle size={11} /> {errors.branch.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email ID <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <Mail size={16} />
                  </div>
                  <input
                    id="reg-email"
                    type="email"
                    placeholder="your.email@college.edu"
                    autoComplete="email"
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none
                      ${errors.email
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address',
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="reg-password" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-gray-400 mb-1.5">Minimum 6 characters. Remember this — it cannot be recovered.</p>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <Lock size={16} />
                  </div>
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    className={`w-full pl-9 pr-10 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none
                      ${errors.password
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Password must be at least 6 characters' },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <Lock size={16} />
                  </div>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className={`w-full pl-9 pr-10 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none
                      ${errors.confirmPassword
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: (val) => val === passwordValue || 'Passwords do not match',
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600 transition-colors"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Required fields note */}
              <p className="text-xs text-gray-400">
                <span className="text-red-500">*</span> All fields are required
              </p>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => router.push('/login')}
                  className="flex-1 py-2.5 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 active:scale-[0.98] text-purple-700 font-medium text-sm transition-all duration-150 flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft size={15} />
                  Back to Login
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ minHeight: '44px' }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Registering...
                    </>
                  ) : (
                    <>
                      Submit Registration
                      <CheckCircle2 size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-purple-400 mt-5">
          DevOpsDash © 2026 · Academic Portal
        </p>
      </div>
    </div>
  );
}