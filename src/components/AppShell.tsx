import React, { useState, useEffect } from 'react';
import {
  Bell,
  ChevronLeft,
  ClipboardCheck,
  Home,
  LayoutGrid,
  LogOut,
  Megaphone,
  Menu as MenuIcon,
  Newspaper,
  User,
  X,
  CheckCheck,
} from 'lucide-react';
import {
  Announcement,
  EmployeeAccount,
  PageRoute,
} from '../types/sapa';
import { SapaLockup } from './SapaLogo';

interface AppShellProps {
  currentPage: PageRoute;
  pageTitle: string;
  user: EmployeeAccount;
  announcements: Announcement[];
  readNotificationIds: string[];
  onNavigate: (page: PageRoute) => void;
  onBack?: () => void;
  onSelectAnnouncement: (ann: Announcement) => void;
  onMarkAllNotificationsRead: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentPage,
  pageTitle,
  user,
  announcements,
  readNotificationIds,
  onNavigate,
  onBack,
  onSelectAnnouncement,
  onMarkAllNotificationsRead,
  onLogout,
  children,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const unreadCount = announcements.filter(
    (a) => !readNotificationIds.includes(a.id)
  ).length;

  const sidebarItems: {
    page: PageRoute;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      page: PageRoute.DASHBOARD,
      label: 'Beranda',
      icon: <Home className="w-5 h-5" />,
    },
    {
      page: PageRoute.MENU,
      label: 'Menu Layanan',
      icon: <LayoutGrid className="w-5 h-5" />,
    },
    {
      page: PageRoute.INFORMASI,
      label: 'Informasi',
      icon: <Newspaper className="w-5 h-5" />,
    },
    {
      page: PageRoute.ABSENSI,
      label: 'Absensi',
      icon: <ClipboardCheck className="w-5 h-5" />,
    },
    {
      page: PageRoute.ASPIRASI,
      label: 'Aspirasi',
      icon: <Megaphone className="w-5 h-5" />,
    },
    {
      page: PageRoute.PROFIL,
      label: 'Profil Karyawan',
      icon: <User className="w-5 h-5" />,
    },
  ];

  const isNavActive = (page: PageRoute) => {
    if (page === PageRoute.INFORMASI && currentPage === PageRoute.INFORMASI_DETAIL) {
      return true;
    }
    return currentPage === page;
  };

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#261616] relative flex flex-col lg:flex-row">
      {/* Ambient soft background blobs */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
        aria-hidden="true"
      >
        <div className="absolute -top-28 right-0 w-[440px] h-[440px] rounded-full bg-[#FFF3B0]/45 blur-3xl" />
        <div className="absolute top-1/2 -left-28 w-[360px] h-[360px] rounded-full bg-[#E09F3E]/12 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[380px] h-[380px] rounded-full bg-[#335C67]/10 blur-3xl" />
      </div>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 z-30 bg-[#540B0E] text-white shadow-xl">
        <div className="px-6 pt-7 pb-6 border-b border-white/10">
          <button
            type="button"
            onClick={() => onNavigate(PageRoute.DASHBOARD)}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#FFF3B0] rounded-xl"
          >
            <SapaLockup light />
          </button>
          <p className="mt-2 text-xs text-[#FFF3B0]/85 leading-relaxed">
            Sarana Absensi, Penyampaian Informasi dan Aspirasi
          </p>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto" aria-label="Navigasi Utama">
          {sidebarItems.map((item) => {
            const active = isNavActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#540B0E] shadow-md'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={active ? 'text-[#9E2A2B]' : 'text-[#E09F3E]'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 bg-black/15">
          <div className="flex items-center gap-3 mb-3 px-1">
            <div className="w-10 h-10 rounded-full bg-[#E09F3E] text-[#540B0E] font-bold flex items-center justify-center text-sm shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {user.name}
              </p>
              <p className="text-xs text-[#FFF3B0]/80 truncate">
                {user.role}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#9E2A2B] text-white text-sm font-medium transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* MAIN COLUMN */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen relative z-10">
        {/* DESKTOP TOP HEADER (Sticky glass 3-zone contract) */}
        <header
          className={`hidden lg:flex sticky top-0 z-20 items-center justify-between gap-8 px-8 py-4 transition-all duration-200 ${
            scrolled
              ? 'glass-nav border-b shadow-sm'
              : 'bg-[#FAF8F5]/75 backdrop-blur-md border-b border-[#540B0E]/8'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            {onBack && currentPage !== PageRoute.DASHBOARD && (
              <button
                type="button"
                onClick={onBack}
                className="p-2 rounded-xl hover:bg-[#540B0E]/10 text-[#540B0E] transition-colors"
                aria-label="Kembali"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <h1 className="font-display text-xl font-bold text-[#540B0E] truncate whitespace-nowrap">
              {pageTitle}
            </h1>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-[#5A4646]">
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.DASHBOARD)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#540B0E] ${
                currentPage === PageRoute.DASHBOARD
                  ? 'text-[#540B0E] font-semibold underline underline-offset-8 decoration-[#9E2A2B] decoration-2'
                  : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.MENU)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#540B0E] ${
                currentPage === PageRoute.MENU
                  ? 'text-[#540B0E] font-semibold underline underline-offset-8 decoration-[#9E2A2B] decoration-2'
                  : ''
              }`}
            >
              Layanan
            </button>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.INFORMASI)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#540B0E] ${
                currentPage === PageRoute.INFORMASI ||
                currentPage === PageRoute.INFORMASI_DETAIL
                  ? 'text-[#540B0E] font-semibold underline underline-offset-8 decoration-[#9E2A2B] decoration-2'
                  : ''
              }`}
            >
              Informasi
            </button>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.ABSENSI)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#540B0E] ${
                currentPage === PageRoute.ABSENSI
                  ? 'text-[#540B0E] font-semibold underline underline-offset-8 decoration-[#9E2A2B] decoration-2'
                  : ''
              }`}
            >
              Absensi
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0 relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative min-w-[44px] min-h-[44px] rounded-2xl glass-panel flex items-center justify-center text-[#540B0E] hover:bg-white transition-colors"
              aria-label="Notifikasi pengumuman"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#9E2A2B] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate(PageRoute.PROFIL)}
              className="flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-2xl glass-panel hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <span className="w-8 h-8 rounded-full bg-[#540B0E] text-[#FFF3B0] text-xs font-bold flex items-center justify-center">
                {initials}
              </span>
              <span className="text-sm font-semibold text-[#261616]">
                {user.name.split(' ')[0]}
              </span>
            </button>
          </div>
        </header>

        {/* MOBILE TOP APP BAR (56px height, Maroon identity matching mockup) */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 bg-[#540B0E] text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2 min-w-0">
            {currentPage === PageRoute.DASHBOARD ? (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-white/10"
                aria-label="Buka menu navigasi"
              >
                <MenuIcon className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBack || (() => onNavigate(PageRoute.DASHBOARD))}
                className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-white/10"
                aria-label="Kembali"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {currentPage === PageRoute.DASHBOARD ? (
              <SapaLockup compact light />
            ) : (
              <span className="font-display text-lg font-bold truncate">
                {pageTitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
              aria-label="Notifikasi"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#E09F3E] text-[#540B0E] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            {currentPage === PageRoute.DASHBOARD ? (
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.PROFIL)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
                aria-label="Profil Saya"
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#540B0E] text-xs font-bold flex items-center justify-center">
                  {initials}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.DASHBOARD)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
                aria-label="Kembali ke Beranda"
              >
                <Home className="w-5 h-5" />
              </button>
            )}
          </div>
        </header>

        {/* NOTIFICATION POPOVER */}
        {notifOpen && (
          <div className="fixed inset-0 z-50" onClick={() => setNotifOpen(false)}>
            <div
              className="absolute right-4 top-16 lg:right-8 lg:top-20 w-[calc(100vw-2rem)] max-w-sm glass-panel rounded-3xl p-5 shadow-2xl border border-[#540B0E]/15 bg-white/95"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#540B0E]/10">
                <div>
                  <h2 className="font-display text-base font-bold text-[#540B0E]">
                    Notifikasi Informasi
                  </h2>
                  <p className="text-xs text-[#6E5959]">
                    {unreadCount > 0
                      ? `${unreadCount} pengumuman belum dibaca`
                      : 'Semua pengumuman telah dibaca'}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllNotificationsRead}
                      className="text-xs font-semibold text-[#335C67] hover:text-[#540B0E] px-2 py-1 rounded-lg flex items-center gap-1"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>Tandai dibaca</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="p-1.5 rounded-xl text-[#6E5959] hover:bg-[#540B0E]/10"
                    aria-label="Tutup notifikasi"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 max-h-72 overflow-y-auto divide-y divide-[#540B0E]/8">
                {announcements.slice(0, 4).map((ann) => {
                  const isUnread = !readNotificationIds.includes(ann.id);
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onSelectAnnouncement(ann);
                      }}
                      className="w-full text-left py-3 px-2 rounded-xl hover:bg-[#FFF3B0]/35 transition-colors flex items-start gap-3"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isUnread
                            ? 'bg-[#9E2A2B] text-white'
                            : 'bg-[#540B0E]/10 text-[#540B0E]'
                        }`}
                      >
                        <Megaphone className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#261616] line-clamp-1">
                          {ann.title}
                        </p>
                        <p className="text-xs text-[#6E5959] mt-0.5">
                          {ann.category} · {ann.publishedDate}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  onNavigate(PageRoute.INFORMASI);
                }}
                className="mt-3 w-full py-2.5 rounded-xl bg-[#540B0E] text-white text-xs font-semibold hover:bg-[#9E2A2B] transition-colors"
              >
                Lihat Semua Informasi
              </button>
            </div>
          </div>
        )}

        {/* MOBILE SLIDE DRAWER */}
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden bg-black/45 backdrop-blur-xs flex"
            onClick={() => setDrawerOpen(false)}
          >
            <div
              className="w-72 max-w-[82vw] bg-[#540B0E] text-white h-full flex flex-col p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-5 border-b border-white/15">
                <SapaLockup compact light />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/10"
                  aria-label="Tutup menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 border-b border-white/15 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#E09F3E] text-[#540B0E] font-bold flex items-center justify-center">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-[#FFF3B0]/80 truncate">
                    {user.role}
                  </p>
                </div>
              </div>

              <nav className="flex-1 py-4 space-y-1.5 overflow-y-auto">
                {sidebarItems.map((item) => {
                  const active = isNavActive(item.page);
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onNavigate(item.page);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-white text-[#540B0E]'
                          : 'text-white/90 hover:bg-white/10'
                      }`}
                    >
                      <span className={active ? 'text-[#9E2A2B]' : 'text-[#E09F3E]'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#9E2A2B] text-white text-sm font-semibold"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        )}

        {/* PAGE CONTENT */}
        <main className="flex-1 px-4 pt-5 pb-24 lg:px-8 lg:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>

        {/* MOBILE FIXED BOTTOM NAVIGATION (Beranda, Informasi, Absensi, Aspirasi — 64px height) */}
        <nav
          className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 glass-nav border-t grid grid-cols-4 items-center px-2 shadow-[0_-6px_24px_rgba(84,11,14,0.08)]"
          aria-label="Navigasi Cepat Bawah"
        >
          {[
            {
              page: PageRoute.DASHBOARD,
              label: 'Beranda',
              icon: Home,
            },
            {
              page: PageRoute.INFORMASI,
              label: 'Informasi',
              icon: Newspaper,
            },
            {
              page: PageRoute.ABSENSI,
              label: 'Absensi',
              icon: ClipboardCheck,
            },
            {
              page: PageRoute.ASPIRASI,
              label: 'Aspirasi',
              icon: Megaphone,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = isNavActive(tab.page);
            return (
              <button
                key={tab.page}
                type="button"
                onClick={() => onNavigate(tab.page)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  active
                    ? 'text-[#540B0E] font-semibold'
                    : 'text-[#6E5959] hover:text-[#540B0E]'
                }`}
              >
                <span
                  className={`px-3 py-1 rounded-xl transition-colors ${
                    active ? 'bg-[#540B0E]/10 text-[#9E2A2B]' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
