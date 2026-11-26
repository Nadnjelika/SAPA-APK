import {
  Announcement,
  AnnouncementCategory,
  AspirationRecord,
  AttendanceRecord,
  AttendanceType,
  EmployeeAccount,
  UserPreferences,
} from '../types/sapa';

export const DEMO_ACCOUNTS: EmployeeAccount[] = [
  {
    id: 'emp-001',
    username: 'nadia',
    password: 'password123',
    name: 'Nadia Enjelika',
    nik: 'nik12345678',
    role: 'Public Relations Team',
    department: 'Divisi Public Relations',
    email: 'nadia.enjelika@perusahaan.co.id',
    phone: '0812-3456-7890',
    officeLocation: 'Kantor Pusat Jakarta — Lantai 8',
    joinDate: '14 Maret 2022',
  },
  {
    id: 'emp-002',
    username: 'budi',
    password: 'password123',
    name: 'Budi Santoso',
    nik: 'nik87654321',
    role: 'Staf Operasional Lapangan',
    department: 'Divisi Operasional & Logistik',
    email: 'budi.santoso@perusahaan.co.id',
    phone: '0813-9876-5432',
    officeLocation: 'Kantor Pusat Jakarta — Lantai 4',
    joinDate: '02 Agustus 2021',
  },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Jadwal Maintenance Sistem SAPA',
    category: AnnouncementCategory.PENGUMUMAN,
    publishedDate: '24 Nov 2026',
    author: 'Tim Infrastruktur TI',
    summary:
      'Pemeliharaan rutin sistem internal SAPA akan dilaksanakan pada hari Sabtu pukul 22.00–24.00 WIB untuk peningkatan stabilitas layanan.',
    content: [
      'Kepada seluruh karyawan, kami menginformasikan bahwa Tim Infrastruktur Teknologi Informasi akan melakukan pemeliharaan server dan pembaruan keamanan berkala pada platform SAPA.',
      'Selama jendela waktu pemeliharaan berlangsung, akses pencatatan absensi dan pengajuan aspirasi akan dinonaktifkan sementara selama kurang lebih dua jam.',
      'Karyawan dengan jadwal kerja sif akhir pekan dimohon untuk melakukan konfirmasi kehadiran sebelum pukul 21.45 WIB atau menghubungi koordinator masing-masing divisi.',
    ],
    highlights: [
      'Waktu pelaksanaan: Sabtu, 28 November 2026 pukul 22.00–24.00 WIB',
      'Dampak: Akses portal internal sementara tidak tersedia selama pemeliharaan',
      'Kontak darurat TI: ekstensi internal 4400',
    ],
    attachmentLabel: 'Surat_Pemberitahuan_Maintenance_Nov2026.pdf',
  },
  {
    id: 'ann-2',
    title: 'Pengumuman Cuti Bersama Tahun 2026',
    category: AnnouncementCategory.PENGUMUMAN,
    publishedDate: '20 Nov 2026',
    author: 'Direktorat SDM & Umum',
    summary:
      'Penetapan jadwal libur nasional dan cuti bersama akhir tahun 2026 serta ketentuan pengajuan izin bagi unit layanan operasional.',
    content: [
      'Menindaklanjuti keputusan resmi pemerintah dan kebijakan manajemen perusahaan mengenai hari libur nasional serta cuti bersama akhir tahun 2026, seluruh unit kerja diminta memperhatikan jadwal operasional berikut.',
      'Cuti bersama akhir tahun ditetapkan pada tanggal 24 dan 26 Desember 2026. Karyawan pada unit non-operasional dapat memanfaatkan hak cuti bersama secara otomatis tanpa pemotongan kuota cuti tahunan tambahan.',
      'Bagi unit pelayanan inti yang tetap bertugas pada tanggal tersebut, mekanisme kompensasi lembur dan penggantian hari libur diatur sesuai pedoman HR terbaru.',
    ],
    highlights: [
      'Tanggal Cuti Bersama: 24 & 26 Desember 2026',
      'Batas pengajuan izin cuti tambahan: 10 Desember 2026',
      'Jadwal kembali aktif penuh: Senin, 4 Januari 2027',
    ],
    attachmentLabel: 'Edaran_HR_Cuti_Bersama_2026.pdf',
  },
  {
    id: 'ann-3',
    title: 'Informasi Lomba Internal Perusahaan',
    category: AnnouncementCategory.KEGIATAN,
    publishedDate: '15 Nov 2026',
    author: 'Panitia HUT Perusahaan',
    summary:
      'Pendaftaran kompetisi inovasi antar-divisi dan turnamen olahraga internal resmi dibuka hingga akhir bulan November 2026.',
    content: [
      'Dalam rangka memperingati hari jadi perusahaan ke-18, panitia mengundang seluruh karyawan dari setiap divisi untuk berpartisipasi dalam rangkaian lomba internal bertema Kolaborasi Berkelanjutan.',
      'Terdapat tiga kategori utama yang dapat diikuti: Kompetisi Ide Efisiensi Kerja, Turnamen Bulu Tangkis Beregu, dan Lomba Fotografi Lingkungan Kerja.',
      'Pendaftaran tim dilakukan melalui koordinator masing-masing departemen dengan melampirkan daftar nama peserta paling lambat tanggal 30 November 2026.',
    ],
    highlights: [
      'Periode pendaftaran: 15–30 November 2026',
      'Babak penyisihan olahraga: 5–12 Desember 2026 di Aula Utama',
      'Hadiah apresiasi tim pemenang diumumkan pada acara Town Hall akhir tahun',
    ],
  },
  {
    id: 'ann-4',
    title: 'Update Prosedur HR & Pengajuan Surat Sakit',
    category: AnnouncementCategory.PENGUMUMAN,
    publishedDate: '10 Nov 2026',
    author: 'Divisi Sumber Daya Manusia',
    summary:
      'Pembaruan alur unggah surat keterangan dokter digital melalui fitur Absensi SAPA untuk mempercepat verifikasi administrasi.',
    content: [
      'Efektif mulai pertengahan November 2026, seluruh pengajuan ketidakhadiran karena sakit atau izin mendesak wajib dilampirkan bukti foto atau pindaian surat resmi langsung melalui modul Absensi di SAPA.',
      'Karyawan tidak perlu lagi menyerahkan salinan fisik surat keterangan dokter ke meja HR apabila berkas digital yang diunggah terbaca dengan jelas dan memuat tanggal pemeriksaan serta tanda tangan tenaga medis.',
      'Verifikasi dari atasan langsung dan tim HR akan diproses maksimal dalam satu hari kerja setelah berkas diterima.',
    ],
    highlights: [
      'Format berkas yang diterima: JPG, PNG, atau PDF maksimal 5 MB',
      'Batas unggah bukti sakit: paling lambat 1x24 jam setelah masuk kerja kembali',
    ],
  },
  {
    id: 'ann-5',
    title: 'Workshop Kesehatan Mental & Ergonomi Kerja',
    category: AnnouncementCategory.KEGIATAN,
    publishedDate: '04 Nov 2026',
    author: 'Komite K3 & Kesejahteraan',
    summary:
      'Sesi interaktif bersama praktisi kesehatan kerja mengenai pencegahan kelelahan mata dan postur duduk ideal di kantor.',
    content: [
      'Komite Keselamatan dan Kesehatan Kerja (K3) mengadakan workshop khusus bagi seluruh karyawan mengenai manajemen stres kerja dan ergonomi meja kerja.',
      'Acara ini diselenggarakan secara hybrid dari Ruang Auditorium Lantai 2 dan dapat diikuti oleh seluruh staf kantor cabang melalui tautan siaran internal.',
    ],
    highlights: [
      'Hari/Tanggal: Jumat, 4 Desember 2026 pukul 14.00–15.30 WIB',
      'Fasilitas: Konsultasi ergonomi singkat dan panduan peregangan kerja',
    ],
  },
];

export const INITIAL_ATTENDANCE_HISTORY: AttendanceRecord[] = [
  {
    id: 'att-seed-1',
    employeeId: 'emp-001',
    employeeName: 'Nadia Enjelika',
    type: AttendanceType.HADIR,
    date: '2026-11-24',
    submittedAt: '24 Nov 2026, 08:12 WIB',
    notes: 'Kehadiran harian dikonfirmasi melalui portal SAPA.',
  },
  {
    id: 'att-seed-2',
    employeeId: 'emp-001',
    employeeName: 'Nadia Enjelika',
    type: AttendanceType.HADIR,
    date: '2026-11-23',
    submittedAt: '23 Nov 2026, 08:05 WIB',
    notes: 'Kehadiran harian dikonfirmasi melalui portal SAPA.',
  },
  {
    id: 'att-seed-3',
    employeeId: 'emp-001',
    employeeName: 'Nadia Enjelika',
    type: AttendanceType.IZIN,
    date: '2026-11-18',
    submittedAt: '18 Nov 2026, 07:45 WIB',
    notes: 'Izin mengurus dokumen perpanjangan paspor keluarga di kantor imigrasi.',
    fileName: 'Surat_Permohonan_Izin_Nadia.pdf',
  },
];

export const INITIAL_ASPIRATION_HISTORY: AspirationRecord[] = [
  {
    id: 'asp-seed-1',
    employeeId: 'emp-001',
    employeeName: 'Nadia Enjelika',
    title: 'Penambahan Pencahayaan Area Parkir Timur',
    message:
      'Mohon pertimbangan penambahan lampu penerangan di koridor parkir timur lantai dasar agar karyawan yang pulang lembur merasa lebih aman dan nyaman.',
    submittedAt: '19 Nov 2026, 16:40 WIB',
  },
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  emailNotification: true,
  attendanceReminder: true,
  compactDashboard: false,
};
