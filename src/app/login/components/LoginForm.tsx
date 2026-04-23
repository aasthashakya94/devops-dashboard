'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Key, Eye, EyeOff, Terminal, AlertCircle, Loader2, ChevronRight } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { loginStudent, validateRegistrationCode, seedDemoStudent } from '@/lib/auth';

interface LoginFormData {
  email: string;
  password: string;
}

interface RegCodeData {
  regCode: string;
}

// Demo credentials box component
function DemoCredentials({ onUse }: { onUse: (email: string, password: string) => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(field);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  return (
    <div className="mt-4 rounded-xl border border-purple-200 bg-purple-50 p-3">
      <p className="text-xs font-600 text-purple-700 mb-2 flex items-center gap-1">
        <Terminal size={12} />
        Demo Credentials
      </p>
      <div className="space-y-1.5">
        {[
          { label: 'Email', value: 'arjun.sharma@devopsdash.edu' },
          { label: 'Password', value: 'DevOps@2026' },
        ].map((item) => (
          <div key={`demo-${item.label}`} className="flex items-center justify-between gap-2">
            <span className="text-xs text-purple-600 font-medium w-16">{item.label}</span>
            <span className="text-xs font-mono text-purple-800 flex-1 truncate">{item.value}</span>
            <button
              type="button"
              onClick={() => copyToClipboard(item.value, item.label)}
              className="text-xs px-2 py-0.5 rounded bg-purple-200 text-purple-700 hover:bg-purple-300 transition-colors"
            >
              {copied === item.label ? '✓' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onUse('arjun.sharma@devopsdash.edu', 'DevOps@2026')}
        className="mt-2 w-full text-xs py-1.5 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors font-medium"
      >
        Use Demo Account
      </button>
    </div>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [regCodeError, setRegCodeError] = useState('');
  const [regCodeLoading, setRegCodeLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>();

  const {
    register: regRegister,
    handleSubmit: regHandleSubmit,
    formState: { errors: regErrors },
  } = useForm<RegCodeData>();

  useEffect(() => {
    seedDemoStudent();
  }, []);

  const onLogin = async (data: LoginFormData) => {
    setLoginLoading(true);
    setLoginError('');
    // BACKEND INTEGRATION POINT: Replace with Firebase Auth signInWithEmailAndPassword
    await new Promise(r => setTimeout(r, 800));
    const result = loginStudent(data.email, data.password);
    setLoginLoading(false);
    if (result.success) {
      toast.success('Welcome back! Redirecting to your dashboard...');
      setTimeout(() => router.push('/student-dashboard'), 600);
    } else {
      setLoginError('Invalid credentials — use the demo accounts below to sign in');
    }
  };

  const onRegCode = async (data: RegCodeData) => {
    setRegCodeLoading(true);
    setRegCodeError('');
    await new Promise(r => setTimeout(r, 500));
    const valid = validateRegistrationCode(data.regCode);
    setRegCodeLoading(false);
    if (valid) {
      toast.success('Code verified! Taking you to registration...');
      setTimeout(() => router.push('/registration'), 600);
    } else {
      setRegCodeError('Invalid registration code. Please check with your instructor.');
    }
  };

  const fillDemo = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-[#f3e5f5] to-purple-100 flex items-center justify-center px-4 py-10">
      <Toaster position="top-center" richColors />

      <div className="w-full max-w-md animate-slide-up">
        {/* Logo + Brand */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-600 shadow-lg mb-3">
            <Terminal size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-purple-900 tracking-tight">DevOpsDash</h1>
          <p className="text-sm text-purple-500 mt-0.5">Academic Portal</p>
        </div>

        {/* Main Login Card */}
        <div className="bg-white rounded-2xl card-shadow-lg overflow-hidden">
          {/* Purple header stripe */}
          <div className="bg-purple-600 px-6 py-4">
            <h2 className="text-white font-semibold text-base leading-tight">
              Fundamental of DevOps
            </h2>
            <p className="text-purple-200 text-sm mt-0.5">AIML / IT1 / IT2</p>
          </div>

          <div className="px-6 py-6">
            <form onSubmit={handleSubmit(onLogin)} noValidate>
              {/* Login Error Banner */}
              {loginError && (
                <div className="mb-4 flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5 animate-fade-in">
                  <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{loginError}</p>
                </div>
              )}

              {/* Email Field */}
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email ID
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <Mail size={17} />
                  </div>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your.email@college.edu"
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none
                      ${errors.email
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address',
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="mb-5">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                    <Lock size={17} />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className={`w-full pl-9 pr-10 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none
                      ${errors.password
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...register('password', { required: 'Password is required' })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.password.message}
                  </p>
                )}
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ minHeight: '44px' }}
              >
                {loginLoading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    LOGIN
                    <ChevronRight size={17} />
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <DemoCredentials onUse={fillDemo} />
          </div>
        </div>

        {/* Registration Code Section */}
        <div className="mt-4 bg-white rounded-2xl card-shadow overflow-hidden">
          <div className="px-6 py-5">
            <p className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-1.5">
              <Key size={15} className="text-purple-500" />
              New User? Enter Code here
            </p>

            <form onSubmit={regHandleSubmit(onRegCode)} noValidate>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Registration code"
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm transition-all duration-150 outline-none font-mono tracking-widest uppercase
                      ${regErrors.regCode || regCodeError
                        ? 'border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200' :'border-purple-200 bg-purple-50/40 focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
                      }`}
                    {...regRegister('regCode', { required: 'Please enter the registration code' })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={regCodeLoading}
                  className="px-4 py-2.5 rounded-xl bg-purple-100 hover:bg-purple-200 active:scale-[0.97] text-purple-700 font-semibold text-sm transition-all duration-150 flex items-center gap-1.5 disabled:opacity-70 whitespace-nowrap"
                >
                  {regCodeLoading ? <Loader2 size={15} className="animate-spin" /> : null}
                  Register here
                </button>
              </div>
              {(regErrors.regCode || regCodeError) && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {regErrors.regCode?.message || regCodeError}
                </p>
              )}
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