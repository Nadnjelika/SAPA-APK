import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarCheck,
  ChevronRight,
  Clock,
  LayoutGrid,
  Megaphone,
  Newspaper,
  UserCheck,
} from 'lucide-react';
import {
  Announcement,
  AspirationRecord,
  AttendanceRecord,
  EmployeeAccount,
  PageRoute,
} from '../types/sapa';
import {
  formatIndonesianDate,
  formatIndonesianTime,
  getIndonesianGreeting,
  getTodayIsoDate,
} from '../utils/storage';

interface DashboardPageProps {
  user: EmployeeAccount;
  announcements: Announcement[];
  attendanceHistory: AttendanceRecord[];
  aspirationHistory: AspirationRecord[];
  compactMode: boolean;
  onNavigate: (page: PageRoute) => void;
  onSelectAnnouncement: (ann: Announcement) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  announcements,
  attendanceHistory,
  aspirationHistory,
  compactMode,
  onNavigate,
  onSelectAnnouncement,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const todayIso = getTodayIsoDate();
  const userAttendance = attendanceHistory.filter(
    (item) => item.employeeId === user.id
  );
  const todayRecord = userAttendance.find((item) => item.date === todayIso);
  const userAspirations = aspirationHistory.filter(
    (item) => item.employeeId === user.id
  );

  const firstName = user.name.split(' ')[0];
  const greeting = getIndonesianGreeting(now);

  const quickServices = [
    {
      page: PageRoute.INFORMASI,
      title: 'Informasi',
      subtitle: 'Pengumuman & kebijakan terbaru',
      icon: Newspaper,
      iconBg: 'bg-[#540B0E]/10 text-[#540B0E]',
      accent: 'hover:border-[#540B0E]/30',
    },
    {
      page: PageRoute.ABSENSI,
      title: 'Absensi',
      subtitle: 'Catat Hadir, Sakit, atau Izin',
      icon: Clock,
      iconBg: 'bg-[#335C67]/12 text-[#335C67]',
      accent: 'hover:border-[#335C67]/35',
    },
    {
      page: PageRoute.ASPIRASI,
      title: 'Aspirasi',
      subtitle: 'Sampaikan saran dan masukan',
      icon: Megaphone,
      iconBg: 'bg-[#E09F3E]/18 text-[#9E5B08]',
      accent: 'hover:border-[#E09F3E]/45',
    },
    {
      page: PageRoute.MENU,
      title: 'Menu Lainnya',
      subtitle: 'Daftar lengkap layanan SAPA',
      icon: LayoutGrid,
      iconBg: 'bg-[#9E2A2B]/12 text-[#9E2A2B]',
      accent: 'hover:border-[#9E2A2B]/35',
    },
  ];

  return (
    <div className="space-y-7">
      {/* HERO GREETING BANNER (Maroon identity curve inspired by Mockup #4) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="glass-maroon text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        <div
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#E09F3E]/20 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -left-10 -bottom-14 w-52 h-52 rounded-full bg-[#335C67]/35 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#FFF3B0] tabular-nums">
              {formatIndonesianDate(now)} · {formatIndonesianTime(now)}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1.5 text-white">
              {greeting}, {firstName}
            </h2>
            <p className="text-sm sm:text-base text-white/85 mt-1">
              Semoga hari ini berjalan lancar!
            </p>
            <p className="text-xs text-[#FFF3B0]/85 mt-3">
              {user.role} · {user.department}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-white/12 border border-white/15 backdrop-blur-md">
              <p className="text-[11px] text-[#FFF3B0]/90">Status Kehadiran Hari Ini</p>
              <div className="flex items-center gap-2 mt-1">
                <UserCheck className="w-4 h-4 text-[#E09F3E]" />
                <span className="text-sm font-semibold">
                  {todayRecord
                    ? `${todayRecord.type} (${todayRecord.submittedAt.split(',')[1]?.trim() || 'Tercatat'})`
                    : 'Belum Absen Hari Ini'}
                </span>
              </div>
            </div>

            {!todayRecord && (
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.ABSENSI)}
                className="sapa-btn-feedback px-5 py-3 rounded-2xl bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-sm whitespace-nowrap shadow-md"
              >
                Absen Sekarang
              </button>
            )}
          </div>
        </div>
      </motion.section>

      {/* RINGKASAN LAYANAN (4-card grid: 2x2 mobile matching mockup #4, 4-col desktop) */}
      <section aria-labelledby="layanan-heading">
        <div className="flex items-center justify-between mb-4">
          <h3
            id="layanan-heading"
            className="font-display text-lg sm:text-xl font-bold text-[#540B0E]"
          >
            Layanan Utama SAPA
          </h3>
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.PROFIL)}
            className="text-xs sm:text-sm font-semibold text-[#335C67] hover:text-[#540B0E] transition-colors"
          >
            Profil Karyawan &rsaquo;
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {quickServices.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.button
                key={svc.title}
                type="button"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate(svc.page)}
                className={`group text-left glass-panel sapa-card-hover rounded-3xl p-4 sm:p-6 ${svc.accent}`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${svc.iconBg} transition-transform duration-150 group-hover:scale-105`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="mt-4 font-semibold text-sm sm:text-base text-[#261616] group-hover:text-[#540B0E]">
                  {svc.title}
                </h4>
                <p className="mt-1 text-xs text-[#6E5959] leading-relaxed hidden sm:block">
                  {svc.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ANALITIK & RINGKASAN PROTOTIPE (Clean tabular stats) */}
      {!compactMode && (
        <section
          aria-label="Ringkasan Aktivitas Anda"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
        >
          <div className="glass-panel rounded-2xl p-4 sm:p-5">
            <p className="text-xs text-[#6E5959]">Riwayat Absensi</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#540B0E] tabular-nums">
              {userAttendance.length}
            </p>
            <p className="mt-1 text-xs text-[#335C67]">Catatan tersimpan</p>
          </div>

          <div className="glass-panel rounded-2xl p-4 sm:p-5">
            <p className="text-xs text-[#6E5959]">Kehadiran Hadir</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#335C67] tabular-nums">
              {userAttendance.filter((a) => a.type === 'Hadir').length}
            </p>
            <p className="mt-1 text-xs text-[#6E5959]">Sesi terkonfirmasi</p>
          </div>

          <div className="glass-panel rounded-2xl p-4 sm:p-5">
            <p className="text-xs text-[#6E5959]">Aspirasi Terkirim</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#9E2A2B] tabular-nums">
              {userAspirations.length}
            </p>
            <p className="mt-1 text-xs text-[#6E5959]">Masukan ke perusahaan</p>
          </div>

          <div className="glass-panel rounded-2xl p-4 sm:p-5">
            <p className="text-xs text-[#6E5959]">Pengumuman Aktif</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#540B0E] tabular-nums">
              {announcements.length}
            </p>
            <p className="mt-1 text-xs text-[#6E5959]">Informasi internal</p>
          </div>
        </section>
      )}

      {/* PENGUMUMAN TERBARU & AKTIVITAS TERKINI */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <section
          aria-labelledby="pengumuman-heading"
          className="lg:col-span-2 glass-panel rounded-3xl p-5 sm:p-7"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#540B0E]/10">
            <h3
              id="pengumuman-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#540B0E]"
            >
              Pengumuman Terbaru
            </h3>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.INFORMASI)}
              className="text-xs sm:text-sm font-semibold text-[#9E2A2B] hover:text-[#540B0E] inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Lihat Semua</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-[#540B0E]/8 mt-2">
            {announcements.slice(0, 3).map((ann) => (
              <button
                key={ann.id}
                type="button"
                onClick={() => onSelectAnnouncement(ann)}
                className="w-full text-left py-4 px-2 -mx-2 rounded-2xl hover:bg-[#FFF3B0]/30 transition-colors flex items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-[#9E2A2B]/10 text-[#9E2A2B] flex items-center justify-center shrink-0 mt-0.5">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6E5959]">
                      {ann.category} · {ann.publishedDate}
                    </p>
                    <h4 className="font-semibold text-sm sm:text-base text-[#261616] group-hover:text-[#540B0E] truncate mt-0.5">
                      {ann.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5A4646] line-clamp-1 mt-0.5">
                      {ann.summary}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#8D7B7B] group-hover:text-[#540B0E] shrink-0" />
              </button>
            ))}
          </div>
        </section>

        {/* RIWAYAT ABSENSI TERAKHIR */}
        <section
          aria-labelledby="riwayat-ringkas-heading"
          className="glass-panel rounded-3xl p-5 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#540B0E]/10">
              <h3
                id="riwayat-ringkas-heading"
                className="font-display text-lg font-bold text-[#540B0E]"
              >
                Catatan Kehadiran
              </h3>
              <CalendarCheck className="w-5 h-5 text-[#335C67]" />
            </div>

            {userAttendance.length === 0 ? (
              <p className="text-sm text-[#6E5959] py-6">
                Belum ada catatan absensi tersimpan.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#540B0E]/8">
                {userAttendance.slice(0, 4).map((rec) => (
                  <li key={rec.id} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#261616]">
                        {rec.type}
                      </p>
                      <p className="text-xs text-[#6E5959] truncate mt-0.5">
                        {rec.notes}
                      </p>
                    </div>
                    <span className="text-xs text-[#540B0E] font-medium tabular-nums whitespace-nowrap shrink-0">
                      {rec.date}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate(PageRoute.ABSENSI)}
            className="sapa-btn-feedback mt-5 w-full py-3 rounded-2xl bg-[#540B0E]/8 hover:bg-[#540B0E] text-[#540B0E] hover:text-white text-sm font-semibold"
          >
            Buka Layanan Absensi
          </button>
        </section>
      </motion.div>
    </div>
  );
};
