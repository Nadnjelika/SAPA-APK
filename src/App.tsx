/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { INITIAL_ANNOUNCEMENTS } from './data/mockData';
import { AbsensiPage } from './pages/AbsensiPage';
import { AspirasiPage } from './pages/AspirasiPage';
import { DashboardPage } from './pages/DashboardPage';
import { DataTersimpanPage } from './pages/DataTersimpanPage';
import { InformasiPage } from './pages/InformasiPage';
import { LoginPage } from './pages/LoginPage';
import { LogoutPage } from './pages/LogoutPage';
import { MenuPage } from './pages/MenuPage';
import { ProfilPage } from './pages/ProfilPage';
import { SplashPage } from './pages/SplashPage';
import {
  Announcement,
  AspirationRecord,
  AttendanceRecord,
  EmployeeAccount,
  PageRoute,
  SavedSubmissionResult,
  UserPreferences,
} from './types/sapa';
import {
  getAspirationRecords,
  getAttendanceRecords,
  getReadNotificationIds,
  getSessionUserId,
  getStoredAccounts,
  getUserPreferences,
  saveAspirationRecord,
  saveAttendanceRecord,
  saveReadNotificationIds,
  saveStoredAccounts,
  saveUserPreferences,
  setSessionUserId,
} from './utils/storage';

const PAGE_TITLES: Record<PageRoute, string> = {
  [PageRoute.SPLASH]: 'SAPA',
  [PageRoute.LOGIN]: 'Masuk',
  [PageRoute.DASHBOARD]: 'Beranda SAPA',
  [PageRoute.MENU]: 'Menu Layanan',
  [PageRoute.INFORMASI]: 'Informasi',
  [PageRoute.INFORMASI_DETAIL]: 'Detail Informasi',
  [PageRoute.ABSENSI]: 'Absensi',
  [PageRoute.ASPIRASI]: 'Aspirasi',
  [PageRoute.DATA_TERSIMPAN]: 'Data Tersimpan',
  [PageRoute.PROFIL]: 'Profil Karyawan',
  [PageRoute.SELESAI]: 'Selesai',
};

export default function App() {
  const [accounts, setAccounts] = useState<EmployeeAccount[]>(() =>
    getStoredAccounts()
  );
  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    getSessionUserId()
  );
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const savedId = getSessionUserId();
    return savedId ? PageRoute.DASHBOARD : PageRoute.SPLASH;
  });

  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceRecord[]>(
    () => getAttendanceRecords()
  );
  const [aspirationHistory, setAspirationHistory] = useState<AspirationRecord[]>(
    () => getAspirationRecords()
  );
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(() =>
    getReadNotificationIds()
  );
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    getUserPreferences()
  );

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);
  const [savedResult, setSavedResult] = useState<SavedSubmissionResult | null>(
    null
  );

  const currentUser =
    accounts.find((acc) => acc.id === currentUserId) || null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedAnnouncement]);

  // Ensure authenticated routes never render without a valid user
  useEffect(() => {
    const publicRoutes = [
      PageRoute.SPLASH,
      PageRoute.LOGIN,
      PageRoute.SELESAI,
    ];
    if (!currentUser && !publicRoutes.includes(currentPage)) {
      setCurrentPage(PageRoute.LOGIN);
    }
  }, [currentUser, currentPage]);

  const navigateTo = (page: PageRoute) => {
    if (page !== PageRoute.INFORMASI_DETAIL) {
      setSelectedAnnouncement(null);
    }
    setCurrentPage(page);
  };

  const handleLoginSuccess = (account: EmployeeAccount) => {
    setCurrentUserId(account.id);
    setSessionUserId(account.id);
    setCurrentPage(PageRoute.DASHBOARD);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setSessionUserId(null);
    setSelectedAnnouncement(null);
    setSavedResult(null);
    setCurrentPage(PageRoute.SELESAI);
  };

  const handleSelectAnnouncement = (ann: Announcement) => {
    setSelectedAnnouncement(ann);
    if (!readNotificationIds.includes(ann.id)) {
      const updated = [...readNotificationIds, ann.id];
      setReadNotificationIds(updated);
      saveReadNotificationIds(updated);
    }
    setCurrentPage(PageRoute.INFORMASI_DETAIL);
  };

  const handleMarkAllNotificationsRead = () => {
    const allIds = INITIAL_ANNOUNCEMENTS.map((a) => a.id);
    setReadNotificationIds(allIds);
    saveReadNotificationIds(allIds);
  };

  const handleSubmitAttendance = (
    recordInput: Omit<AttendanceRecord, 'id' | 'employeeId' | 'employeeName'>,
    summary: SavedSubmissionResult
  ) => {
    if (!currentUser) return;
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      ...recordInput,
    };
    const updated = saveAttendanceRecord(newRecord);
    setAttendanceHistory(updated);
    setSavedResult(summary);
    setCurrentPage(PageRoute.DATA_TERSIMPAN);
  };

  const handleSubmitAspiration = (
    recordInput: Omit<AspirationRecord, 'id' | 'employeeId' | 'employeeName'>,
    summary: SavedSubmissionResult
  ) => {
    if (!currentUser) return;
    const newRecord: AspirationRecord = {
      id: `asp-${Date.now()}`,
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      ...recordInput,
    };
    const updated = saveAspirationRecord(newRecord);
    setAspirationHistory(updated);
    setSavedResult(summary);
    setCurrentPage(PageRoute.DATA_TERSIMPAN);
  };

  const handleUpdateProfile = (updatedFields: Partial<EmployeeAccount>) => {
    if (!currentUser) return;
    const updatedAccounts = accounts.map((acc) =>
      acc.id === currentUser.id ? { ...acc, ...updatedFields } : acc
    );
    setAccounts(updatedAccounts);
    saveStoredAccounts(updatedAccounts);
  };

  const handleChangePassword = (
    oldPassword: string,
    newPassword: string
  ): boolean => {
    if (!currentUser || currentUser.password !== oldPassword) {
      return false;
    }
    handleUpdateProfile({ password: newPassword });
    return true;
  };

  const handleUpdatePreferences = (prefs: UserPreferences) => {
    setPreferences(prefs);
    saveUserPreferences(prefs);
  };

  const handleBack = () => {
    if (currentPage === PageRoute.INFORMASI_DETAIL) {
      setSelectedAnnouncement(null);
      setCurrentPage(PageRoute.INFORMASI);
      return;
    }
    setCurrentPage(PageRoute.DASHBOARD);
  };

  // PUBLIC ROUTES
  if (currentPage === PageRoute.SPLASH) {
    return <SplashPage onContinue={() => navigateTo(PageRoute.LOGIN)} />;
  }

  if (currentPage === PageRoute.LOGIN) {
    return (
      <LoginPage
        accounts={accounts}
        onLoginSuccess={handleLoginSuccess}
        onBackToSplash={() => navigateTo(PageRoute.SPLASH)}
      />
    );
  }

  if (currentPage === PageRoute.SELESAI) {
    return <LogoutPage onBackToLogin={() => navigateTo(PageRoute.LOGIN)} />;
  }

  if (!currentUser) {
    return null;
  }

  // AUTHENTICATED PORTAL ROUTES
  return (
    <AppShell
      currentPage={currentPage}
      pageTitle={PAGE_TITLES[currentPage]}
      user={currentUser}
      announcements={INITIAL_ANNOUNCEMENTS}
      readNotificationIds={readNotificationIds}
      onNavigate={navigateTo}
      onBack={handleBack}
      onSelectAnnouncement={handleSelectAnnouncement}
      onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
      onLogout={handleLogout}
    >
      {currentPage === PageRoute.DASHBOARD && (
        <DashboardPage
          user={currentUser}
          announcements={INITIAL_ANNOUNCEMENTS}
          attendanceHistory={attendanceHistory}
          aspirationHistory={aspirationHistory}
          compactMode={preferences.compactDashboard}
          onNavigate={navigateTo}
          onSelectAnnouncement={handleSelectAnnouncement}
        />
      )}

      {currentPage === PageRoute.MENU && <MenuPage onNavigate={navigateTo} />}

      {(currentPage === PageRoute.INFORMASI ||
        currentPage === PageRoute.INFORMASI_DETAIL) && (
        <InformasiPage
          announcements={INITIAL_ANNOUNCEMENTS}
          selectedAnnouncement={
            currentPage === PageRoute.INFORMASI_DETAIL
              ? selectedAnnouncement
              : null
          }
          onSelectAnnouncement={handleSelectAnnouncement}
          onClearSelected={() => {
            setSelectedAnnouncement(null);
            setCurrentPage(PageRoute.INFORMASI);
          }}
          onNavigate={navigateTo}
        />
      )}

      {currentPage === PageRoute.ABSENSI && (
        <AbsensiPage
          user={currentUser}
          history={attendanceHistory}
          onSubmitAttendance={handleSubmitAttendance}
        />
      )}

      {currentPage === PageRoute.ASPIRASI && (
        <AspirasiPage
          user={currentUser}
          history={aspirationHistory}
          onSubmitAspiration={handleSubmitAspiration}
        />
      )}

      {currentPage === PageRoute.DATA_TERSIMPAN && savedResult && (
        <DataTersimpanPage
          result={savedResult}
          onBackToDashboard={() => navigateTo(PageRoute.DASHBOARD)}
          onFinishLogout={handleLogout}
          onNavigate={navigateTo}
        />
      )}

      {currentPage === PageRoute.PROFIL && (
        <ProfilPage
          user={currentUser}
          preferences={preferences}
          onUpdateProfile={handleUpdateProfile}
          onChangePassword={handleChangePassword}
          onUpdatePreferences={handleUpdatePreferences}
          onLogout={handleLogout}
        />
      )}
    </AppShell>
  );
}
