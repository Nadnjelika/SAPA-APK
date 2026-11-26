import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lock,
  LogOut,
  Settings,
  User,
  X,
} from 'lucide-react';
import { EmployeeAccount, UserPreferences } from '../types/sapa';

interface ProfilPageProps {
  user: EmployeeAccount;
  preferences: UserPreferences;
  onUpdateProfile: (updated: Partial<EmployeeAccount>) => void;
  onChangePassword: (oldPassword: string, newPassword: string) => boolean;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onLogout: () => void;
}

type ActivePanel = 'none' | 'data_diri' | 'ubah_password' | 'pengaturan' | 'bantuan';

export const ProfilPage: React.FC<ProfilPageProps> = ({
  user,
  preferences,
  onUpdateProfile,
  onChangePassword,
  onUpdatePreferences,
  onLogout,
}) => {
  const [activePanel, setActivePanel] = useState<ActivePanel>('none');
  const [feedback, setFeedback] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Data Diri edit state
  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);
  const [phoneInput, setPhoneInput] = useState(user.phone);
  const [locationInput, setLocationInput] = useState(user.officeLocation);

  // Ubah Password state
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const openPanel = (panel: ActivePanel) => {
    setFeedback('');
    setErrorMsg('');
    setNameInput(user.name);
    setEmailInput(user.email);
    setPhoneInput(user.phone);
    setLocationInput(user.officeLocation);
    setOldPass('');
    setNewPass('');
    setConfirmPass('');
    setActivePanel(panel);
  };

  const handleSaveDataDiri = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim() || !phoneInput.trim()) {
      setErrorMsg('Nama lengkap, email, dan nomor telepon wajib diisi.');
      return;
    }
    onUpdateProfile({
      name: nameInput.trim(),
      email: emailInput.trim(),
      phone: phoneInput.trim(),
      officeLocation: locationInput.trim(),
    });
    setErrorMsg('');
    setFeedback('Data diri berhasil diperbarui pada penyimpanan lokal.');
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPass || !newPass || !confirmPass) {
      setErrorMsg('Seluruh kolom kata sandi wajib diisi.');
      return;
    }
    if (newPass.length < 6) {
      setErrorMsg('Kata sandi baru minimal terdiri dari 6 karakter.');
      return;
    }
    if (newPass !== confirmPass) {
      setErrorMsg('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }
    const ok = onChangePassword(oldPass, newPass);
    if (!ok) {
      setErrorMsg('Kata sandi lama tidak sesuai.');
      return;
    }
    setErrorMsg('');
    setFeedback('Kata sandi akun berhasil diubah.');
    setOldPass('');
    setNewPass('');
    setConfirmPass('');
  };

  const menuRows: {
    id: ActivePanel;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'data_diri',
      label: 'Data Diri',
      subtitle: 'Informasi pribadi, jabatan, dan kontak karyawan',
      icon: <User className="w-5 h-5" />,
    },
    {
      id: 'ubah_password',
      label: 'Ubah Password',
      subtitle: 'Perbarui kata sandi masuk aplikasi SAPA',
      icon: <Lock className="w-5 h-5" />,
    },
    {
      id: 'pengaturan',
      label: 'Pengaturan',
      subtitle: 'Preferensi notifikasi dan tampilan dashboard',
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'bantuan',
      label: 'Bantuan',
      subtitle: 'Panduan penggunaan SAPA dan kontak dukungan HR',
      icon: <HelpCircle className="w-5 h-5" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      {/* LEFT PROFILE CARD (Mockup #13) */}
      <div className="lg:col-span-2 glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
        <div className="flex items-center gap-4 pb-5 border-b border-[#540B0E]/10">
          <div className="w-16 h-16 rounded-full bg-[#540B0E] text-[#FFF3B0] font-display text-xl font-bold flex items-center justify-center shrink-0 shadow-md">
            {initials}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-[#261616] truncate">
              {user.name}
            </h2>
            <p className="text-sm font-medium text-[#540B0E] truncate">
              {user.role}
            </p>
            <p className="text-xs text-[#6E5959] mt-0.5 truncate">
              {user.department}
            </p>
          </div>
        </div>

        {/* Menu List */}
        <div className="space-y-2">
          {menuRows.map((row) => {
            const isSelected = activePanel === row.id;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => openPanel(row.id)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#540B0E] text-white border-[#540B0E] shadow-md'
                    : 'bg-white/80 hover:bg-white text-[#261616] border-[#540B0E]/10'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={
                      isSelected ? 'text-[#FFF3B0]' : 'text-[#540B0E]'
                    }
                  >
                    {row.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{row.label}</p>
                    <p
                      className={`text-xs truncate ${
                        isSelected ? 'text-white/80' : 'text-[#6E5959]'
                      }`}
                    >
                      {row.subtitle}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? 'text-[#FFF3B0]' : 'text-[#8D7B7B]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full h-12 rounded-2xl bg-[#9E2A2B]/10 hover:bg-[#9E2A2B] text-[#9E2A2B] hover:text-white border border-[#9E2A2B]/20 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>

      {/* RIGHT ACCOUNT DETAILS / SUBPANEL */}
      <div className="lg:col-span-3 glass-panel rounded-3xl p-6 sm:p-8">
        {activePanel === 'none' && (
          <div className="space-y-6">
            <div className="pb-4 border-b border-[#540B0E]/10">
              <h3 className="font-display text-xl font-bold text-[#540B0E]">
                Informasi Akun Karyawan
              </h3>
              <p className="text-sm text-[#6E5959] mt-1">
                Ringkasan data kepegawaian aktif yang terhubung dengan akun SAPA Anda.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Nama Lengkap', value: user.name },
                { label: 'Jabatan', value: user.role },
                { label: 'Departemen', value: user.department },
                { label: 'Email Perusahaan', value: user.email },
                { label: 'Nomor Telepon', value: user.phone },
                { label: 'Lokasi Kerja', value: user.officeLocation },
                { label: 'Tanggal Bergabung', value: user.joinDate },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#540B0E]/8"
                >
                  <dt className="text-xs text-[#6E5959]">{item.label}</dt>
                  <dd className="text-sm font-semibold text-[#261616] mt-1">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {activePanel !== 'none' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#540B0E]/10">
              <h3 className="font-display text-xl font-bold text-[#540B0E]">
                {menuRows.find((m) => m.id === activePanel)?.label}
              </h3>
              <button
                type="button"
                onClick={() => setActivePanel('none')}
                className="p-2 rounded-xl text-[#6E5959] hover:bg-[#540B0E]/10"
                aria-label="Tutup panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {feedback && (
              <div className="p-3.5 rounded-2xl bg-[#2E7D32]/10 border border-[#2E7D32]/25 flex items-center gap-3 text-[#1B5E20]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">{feedback}</p>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 flex items-center gap-3 text-[#7D1819]">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">{errorMsg}</p>
              </div>
            )}

            {/* PANEL 1: DATA DIRI */}
            {activePanel === 'data_diri' && (
              <form onSubmit={handleSaveDataDiri} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Email Perusahaan
                  </label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Nomor Telepon
                  </label>
                  <input
                    type="text"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Lokasi Kerja
                  </label>
                  <input
                    type="text"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] text-white text-sm font-semibold transition-colors"
                >
                  Simpan Perubahan
                </button>
              </form>
            )}

            {/* PANEL 2: UBAH PASSWORD */}
            {activePanel === 'ubah_password' && (
              <form onSubmit={handleSavePassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Password Saat Ini
                  </label>
                  <input
                    type="password"
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Password Baru (minimal 6 karakter)
                  </label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#540B0E] mb-1">
                    Konfirmasi Password Baru
                  </label>
                  <input
                    type="password"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full h-11 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] text-white text-sm font-semibold transition-colors"
                >
                  Perbarui Password
                </button>
              </form>
            )}

            {/* PANEL 3: PENGATURAN */}
            {activePanel === 'pengaturan' && (
              <div className="space-y-4">
                {[
                  {
                    key: 'emailNotification' as const,
                    title: 'Notifikasi Pengumuman Baru',
                    desc: 'Tampilkan penanda informasi perusahaan terbaru di header aplikasi.',
                  },
                  {
                    key: 'attendanceReminder' as const,
                    title: 'Pengingat Status Absensi Harian',
                    desc: 'Tampilkan tombol konfirmasi cepat saat Anda belum melakukan absen hari ini.',
                  },
                  {
                    key: 'compactDashboard' as const,
                    title: 'Tampilan Beranda Ringkas',
                    desc: 'Sembunyikan kartu ringkasan statistik di halaman utama untuk fokus cepat.',
                  },
                ].map((item) => {
                  const enabled = preferences[item.key];
                  return (
                    <div
                      key={item.key}
                      className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#540B0E]/10 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#261616]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#6E5959] mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() => {
                          onUpdatePreferences({
                            ...preferences,
                            [item.key]: !enabled,
                          });
                          setFeedback('Pengaturan berhasil disimpan.');
                        }}
                        className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                          enabled ? 'bg-[#540B0E]' : 'bg-[#D6CBCB]'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            enabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* PANEL 4: BANTUAN */}
            {activePanel === 'bantuan' && (
              <div className="space-y-4 text-sm text-[#3D2B2B]">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#540B0E]/10">
                  <p className="font-semibold text-[#540B0E]">
                    Bagaimana cara melakukan absensi Sakit atau Izin?
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#5A4646] leading-relaxed">
                    Buka menu Absensi, pilih Sakit atau Izin, tentukan tanggal, tulis keterangan, lalu unggah foto atau surat keterangan dalam format JPG, PNG, atau PDF.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#540B0E]/10">
                  <p className="font-semibold text-[#540B0E]">
                    Apakah data pada prototipe ini tersimpan setelah halaman dimuat ulang?
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#5A4646] leading-relaxed">
                    Ya. Seluruh catatan absensi, aspirasi, dan pembaruan profil disimpan di penyimpanan lokal peramban (localStorage) selama tidak dihapus dari pengaturan peramban.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF3B0]/45 border border-[#E09F3E]/30">
                  <p className="font-semibold text-[#540B0E]">
                    Kontak Dukungan Internal HR & TI
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#3D2B2B]">
                    Email: sapa-support@perusahaan.co.id · Ekstensi Internal: 4400 (Senin–Jumat, 08.00–17.00 WIB)
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
