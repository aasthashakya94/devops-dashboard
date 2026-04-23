// BACKEND INTEGRATION POINT: Replace localStorage calls with Firebase Auth + Firestore

export interface StudentProfile {
  id: string;
  fullName: string;
  enrollmentNumber: string;
  semester: string;
  branch: 'IT1' | 'IT2' | 'AIML';
  email: string;
  passwordHash: string; // In real app, this would be handled by Firebase Auth
  proxyFlag: boolean;
  attendance: AttendanceData;
  assignments: Assignment[];
  marks: MarksData;
  feedbacks: string[];
  createdAt: string;
}

export interface AttendanceData {
  totalDays: number;
  presentDays: number;
  details: AttendanceDetail[];
}

export interface AttendanceDetail {
  date: string;
  status: 'Present' | 'Absent';
}

export interface Assignment {
  id: string;
  title: string;
  deadline: string;
  status: 'Submitted' | 'Pending';
  submittedAt?: string;
}

export interface MarksData {
  midTerm: number;    // out of 30
  endSem: number;     // out of 60
  practical: number;  // out of 15
  cap: number;        // out of 10
}

const STORAGE_KEY = 'devopsdash_users';
const SESSION_KEY = 'devopsdash_session';
const REGISTRATION_CODE = 'DEVOPS123';

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

function getUsers(): StudentProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StudentProfile[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function validateRegistrationCode(code: string): boolean {
  return code.trim().toUpperCase() === REGISTRATION_CODE;
}

export function registerStudent(data: {
  fullName: string;
  enrollmentNumber: string;
  semester: string;
  branch: 'IT1' | 'IT2' | 'AIML';
  email: string;
  password: string;
}): { success: boolean; error?: string } {
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
  if (existing) {
    return { success: false, error: 'An account with this email already exists.' };
  }
  const existingEnroll = users.find(u => u.enrollmentNumber === data.enrollmentNumber);
  if (existingEnroll) {
    return { success: false, error: 'This enrollment number is already registered.' };
  }

  const newStudent: StudentProfile = {
    id: `student-${Date.now()}`,
    fullName: data.fullName,
    enrollmentNumber: data.enrollmentNumber,
    semester: data.semester,
    branch: data.branch,
    email: data.email,
    passwordHash: simpleHash(data.password),
    proxyFlag: false,
    attendance: {
      totalDays: 11,
      presentDays: 0,
      details: [],
    },
    assignments: [
      {
        id: 'assign-001',
        title: 'Assignment 1: Introduction to DevOps & CI/CD Concepts',
        deadline: '2026-03-15',
        status: 'Pending',
      },
      {
        id: 'assign-002',
        title: 'Assignment 2: Docker Containerization & Image Builds',
        deadline: '2026-03-28',
        status: 'Pending',
      },
      {
        id: 'assign-003',
        title: 'Assignment 3: Kubernetes Deployment & Orchestration',
        deadline: '2026-04-20',
        status: 'Pending',
      },
    ],
    marks: {
      midTerm: 0,
      endSem: 0,
      practical: 0,
      cap: 0,
    },
    feedbacks: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newStudent);
  saveUsers(users);
  return { success: true };
}

export function loginStudent(email: string, password: string): { success: boolean; error?: string; student?: StudentProfile } {
  const users = getUsers();
  const student = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!student) {
    return { success: false, error: 'No account found with this email.' };
  }
  if (student.passwordHash !== simpleHash(password)) {
    return { success: false, error: 'Incorrect password. Please try again.' };
  }
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(SESSION_KEY, student.id);
  }
  return { success: true, student };
}

export function getCurrentStudent(): StudentProfile | null {
  if (typeof window === 'undefined') return null;
  const id = sessionStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const users = getUsers();
  return users.find(u => u.id === id) || null;
}

export function updateStudent(id: string, updates: Partial<StudentProfile>): void {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...updates };
    saveUsers(users);
  }
}

export function logoutStudent(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export function seedDemoStudent(): void {
  const users = getUsers();
  if (users.length > 0) return;
  const demo: StudentProfile = {
    id: 'student-demo-001',
    fullName: 'Arjun Sharma',
    enrollmentNumber: '0801IT221042',
    semester: '4',
    branch: 'IT1',
    email: 'arjun.sharma@devopsdash.edu',
    passwordHash: simpleHash('DevOps@2026'),
    proxyFlag: false,
    attendance: {
      totalDays: 11,
      presentDays: 7,
      details: [
        { date: '2026-03-01', status: 'Present' },
        { date: '2026-03-03', status: 'Present' },
        { date: '2026-03-05', status: 'Absent' },
        { date: '2026-03-08', status: 'Present' },
        { date: '2026-03-10', status: 'Present' },
        { date: '2026-03-12', status: 'Absent' },
        { date: '2026-03-15', status: 'Present' },
        { date: '2026-03-17', status: 'Present' },
        { date: '2026-03-19', status: 'Present' },
        { date: '2026-03-22', status: 'Absent' },
        { date: '2026-03-24', status: 'Present' },
      ],
    },
    assignments: [
      {
        id: 'assign-001',
        title: 'Assignment 1: Introduction to DevOps & CI/CD Concepts',
        deadline: '2026-03-15',
        status: 'Submitted',
        submittedAt: '2026-03-13',
      },
      {
        id: 'assign-002',
        title: 'Assignment 2: Docker Containerization & Image Builds',
        deadline: '2026-03-28',
        status: 'Submitted',
        submittedAt: '2026-03-26',
      },
      {
        id: 'assign-003',
        title: 'Assignment 3: Kubernetes Deployment & Orchestration',
        deadline: '2026-04-20',
        status: 'Pending',
      },
    ],
    marks: {
      midTerm: 22,
      endSem: 0,
      practical: 11,
      cap: 8,
    },
    feedbacks: [],
    createdAt: '2026-01-10T09:00:00.000Z',
  };
  users.push(demo);
  saveUsers(users);
}