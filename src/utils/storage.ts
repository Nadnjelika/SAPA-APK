import {
  DEMO_ACCOUNTS,
  DEFAULT_PREFERENCES,
  INITIAL_ASPIRATION_HISTORY,
  INITIAL_ATTENDANCE_HISTORY,
} from '../data/mockData';
import {
  AspirationRecord,
  AttendanceRecord,
  EmployeeAccount,
  UserPreferences,
} from '../types/sapa';

const KEYS = {
  SESSION_USER_ID: 'sapa_session_user_id_v2',
  ACCOUNTS: 'sapa_accounts_v2',
  ATTENDANCE: 'sapa_attendance_v2',
  ASPIRATIONS: 'sapa_aspirations_v2',
  READ_NOTIFICATIONS: 'sapa_read_notifications_v2',
  PREFERENCES: 'sapa_preferences_v2',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully in prototype mode
  }
}

export function getStoredAccounts(): EmployeeAccount[] {
  const stored = safeRead<EmployeeAccount[] | null>(KEYS.ACCOUNTS, null);
  if (!stored || stored.length === 0) {
    safeWrite(KEYS.ACCOUNTS, DEMO_ACCOUNTS);
    return DEMO_ACCOUNTS;
  }
  return stored;
}

export function saveStoredAccounts(accounts: EmployeeAccount[]): void {
  safeWrite(KEYS.ACCOUNTS, accounts);
}

export function getSessionUserId(): string | null {
  try {
    return window.localStorage.getItem(KEYS.SESSION_USER_ID);
  } catch {
    return null;
  }
}

export function setSessionUserId(userId: string | null): void {
  try {
    if (userId) {
      window.localStorage.setItem(KEYS.SESSION_USER_ID, userId);
    } else {
      window.localStorage.removeItem(KEYS.SESSION_USER_ID);
    }
  } catch {
    // Ignore storage error
  }
}

export function getAttendanceRecords(): AttendanceRecord[] {
  const stored = safeRead<AttendanceRecord[] | null>(KEYS.ATTENDANCE, null);
  if (!stored) {
    safeWrite(KEYS.ATTENDANCE, INITIAL_ATTENDANCE_HISTORY);
    return INITIAL_ATTENDANCE_HISTORY;
  }
  return stored;
}

export function saveAttendanceRecord(record: AttendanceRecord): AttendanceRecord[] {
  const current = getAttendanceRecords();
  const updated = [record, ...current];
  safeWrite(KEYS.ATTENDANCE, updated);
  return updated;
}

export function getAspirationRecords(): AspirationRecord[] {
  const stored = safeRead<AspirationRecord[] | null>(KEYS.ASPIRATIONS, null);
  if (!stored) {
    safeWrite(KEYS.ASPIRATIONS, INITIAL_ASPIRATION_HISTORY);
    return INITIAL_ASPIRATION_HISTORY;
  }
  return stored;
}

export function saveAspirationRecord(record: AspirationRecord): AspirationRecord[] {
  const current = getAspirationRecords();
  const updated = [record, ...current];
  safeWrite(KEYS.ASPIRATIONS, updated);
  return updated;
}

export function getReadNotificationIds(): string[] {
  return safeRead<string[]>(KEYS.READ_NOTIFICATIONS, []);
}

export function saveReadNotificationIds(ids: string[]): void {
  safeWrite(KEYS.READ_NOTIFICATIONS, ids);
}

export function getUserPreferences(): UserPreferences {
  return safeRead<UserPreferences>(KEYS.PREFERENCES, DEFAULT_PREFERENCES);
}

export function saveUserPreferences(prefs: UserPreferences): void {
  safeWrite(KEYS.PREFERENCES, prefs);
}

export function formatIndonesianDate(dateInput?: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput || new Date();
  if (Number.isNaN(date.getTime())) return String(dateInput || '');
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatIndonesianShortDate(dateInput?: Date | string): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput || new Date();
  if (Number.isNaN(date.getTime())) return String(dateInput || '');
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatIndonesianTime(dateInput?: Date): string {
  const date = dateInput || new Date();
  return (
    new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date) + ' WIB'
  );
}

export function getIndonesianGreeting(dateInput?: Date): string {
  const hour = (dateInput || new Date()).getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi';
  if (hour >= 11 && hour < 15) return 'Selamat Siang';
  if (hour >= 15 && hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
