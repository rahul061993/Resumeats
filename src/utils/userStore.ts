import { ResumeData, ResumeSettings } from '../types';
import { SAMPLE_SOFTWARE_ENGINEER, SAMPLE_MARKETING_MANAGER } from '../data/sampleResumes';

export interface SavedResume {
  id: string;
  title: string;
  updatedAt: string;
  targetRole?: string;
  data: ResumeData;
  settings: ResumeSettings;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar: string;
  isLoggedIn: boolean;
  isPremium: boolean;
  premiumExpiry?: string;
  savedResumes: SavedResume[];
}

const STORAGE_KEY_USER = 'resume_builder_user_v2';
const STORAGE_KEY_PAYMENT = 'resume_builder_payment_unlocked';

const DEFAULT_SETTINGS: ResumeSettings = {
  template: 'modern',
  primaryColor: '#4f46e5',
  fontFamily: 'sans',
  fontSize: 'normal',
  lineSpacing: 'normal',
};

// Initial Demo User
const DEFAULT_USER: UserProfile = {
  id: 'user_101',
  email: 'rahul.dev@example.com',
  name: 'Rahul Sharma',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  isLoggedIn: false,
  isPremium: false,
  savedResumes: [
    {
      id: 'res_1',
      title: 'Senior Software Engineer (Main)',
      updatedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      targetRole: 'Full Stack Engineer',
      data: SAMPLE_SOFTWARE_ENGINEER,
      settings: DEFAULT_SETTINGS,
    },
    {
      id: 'res_2',
      title: 'Growth Marketing & Analytics Manager',
      updatedAt: new Date(Date.now() - 3600000 * 72).toISOString(),
      targetRole: 'Growth Marketing Lead',
      data: SAMPLE_MARKETING_MANAGER,
      settings: { ...DEFAULT_SETTINGS, template: 'executive', primaryColor: '#059669' },
    },
  ],
};

export function getStoredUser(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USER);
    if (!raw) return DEFAULT_USER;
    const parsed = JSON.parse(raw);
    const hasPaid = localStorage.getItem(STORAGE_KEY_PAYMENT) === 'true';
    return {
      ...parsed,
      isPremium: parsed.isPremium || hasPaid,
    };
  } catch (err) {
    console.error('Error loading user state from localStorage', err);
    return DEFAULT_USER;
  }
}

export function saveStoredUser(user: UserProfile) {
  try {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    if (user.isPremium) {
      localStorage.setItem(STORAGE_KEY_PAYMENT, 'true');
    }
  } catch (err) {
    console.error('Error saving user to localStorage', err);
  }
}

export function setPaymentUnlockedStatus(unlocked: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY_PAYMENT, unlocked ? 'true' : 'false');
  } catch (e) {
    // ignore
  }
}

export function isPaymentUnlocked(): boolean {
  try {
    const val = localStorage.getItem(STORAGE_KEY_PAYMENT);
    return val === 'true';
  } catch (e) {
    return false;
  }
}
