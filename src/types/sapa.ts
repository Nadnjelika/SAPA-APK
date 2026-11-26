export enum PageRoute {
  SPLASH = 'splash',
  LOGIN = 'login',
  DASHBOARD = 'dashboard',
  MENU = 'menu',
  INFORMASI = 'informasi',
  INFORMASI_DETAIL = 'informasi_detail',
  ABSENSI = 'absensi',
  ASPIRASI = 'aspirasi',
  DATA_TERSIMPAN = 'data_tersimpan',
  PROFIL = 'profil',
  SELESAI = 'selesai',
}

export enum AttendanceType {
  HADIR = 'Hadir',
  SAKIT = 'Sakit',
  IZIN = 'Izin',
}

export enum AnnouncementCategory {
  SEMUA = 'Semua',
  PENGUMUMAN = 'Pengumuman',
  KEGIATAN = 'Kegiatan',
}

export interface EmployeeAccount {
  id: string;
  username: string;
  password: string;
  name: string;
  nik: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  officeLocation: string;
  joinDate: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: Exclude<AnnouncementCategory, AnnouncementCategory.SEMUA>;
  publishedDate: string;
  author: string;
  summary: string;
  content: string[];
  highlights?: string[];
  attachmentLabel?: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  type: AttendanceType;
  date: string;
  submittedAt: string;
  notes: string;
  fileName?: string;
  fileDataUrl?: string;
  fileType?: string;
}

export interface AspirationRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  title: string;
  message: string;
  submittedAt: string;
  fileName?: string;
  fileDataUrl?: string;
}

export interface UserPreferences {
  emailNotification: boolean;
  attendanceReminder: boolean;
  compactDashboard: boolean;
}

export interface SavedSubmissionResult {
  kind: 'absensi' | 'aspirasi';
  title: string;
  subtitle: string;
  detailRows: { label: string; value: string }[];
  previewImageUrl?: string;
  fileName?: string;
}
