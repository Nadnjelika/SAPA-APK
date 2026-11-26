import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  User,
  X,
} from 'lucide-react';
import { CorporateSkylineBackdrop, SapaEmblem } from '../components/SapaLogo';
import { EmployeeAccount } from '../types/sapa';

interface LoginPageProps {
  accounts: EmployeeAccount[];
  onLoginSuccess: (account: EmployeeAccount) => void;
  onBackToSplash: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  accounts,
  onLoginSuccess,
  onBackToSplash,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showHelpModal, setShowHelpModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUser = username.trim().toLowerCase();
    const trimmedPass = password.trim();

    if (!trimmedUser || !trimmedPass) {
      setErrorMessage('Mohon isi username dan password Anda terlebih dahulu.');
      return;
    }

    const matched = accounts.find(
      (acc) =>
        acc.username.toLowerCase() === trimmedUser &&
        acc.password === trimmedPass
    );

    if (!matched) {
      setErrorMessage('Username atau password salah. Silakan coba lagi.');
      return;
    }

    setErrorMessage('');
    onLoginSuccess(matched);
  };

  const fillDemoAccount = (acc: EmployeeAccount) => {
    setUsername(acc.username);
    setPassword(acc.password);
    setErrorMessage('');
    setShowHelpModal(false);
  };

  return (
    <div className="min-h-screen relative bg-[#FAF8F5] flex items-center justify-center px-4 py-12 overflow-hidden">
      <CorporateSkylineBackdrop className="absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md glass-panel rounded-3xl p-7 sm:p-9 shadow-xl"
      >
        <div className="text-center">
          <button
            type="button"
            onClick={onBackToSplash}
            className="inline-flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#540B0E] rounded-2xl p-1"
            title="Kembali ke halaman pembuka"
          >
            <SapaEmblem className="w-16 h-11" />
            <span className="font-display text-3xl font-bold text-[#540B0E] tracking-tight mt-1">
              SAPA
            </span>
          </button>

          <h1 className="font-display text-2xl font-bold text-[#261616] mt-4">
            Selamat Datang
          </h1>
          <p className="text-sm text-[#6E5959] mt-1">
            Silakan masuk ke akun Anda
          </p>
        </div>

        {/* Login Gagal alert banner matching Mockup #3 */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-5 p-3.5 rounded-2xl bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 flex items-start gap-3 text-[#7D1819]"
          >
            <AlertCircle className="w-5 h-5 text-[#9E2A2B] shrink-0 mt-0.5" />
            <p className="text-sm font-medium leading-snug">{errorMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="login-username"
              className="block text-xs font-semibold text-[#540B0E] mb-1.5"
            >
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#6E5959] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="w-full h-12 pl-10 pr-4 rounded-2xl bg-white/90 border border-[#540B0E]/15 text-sm text-[#261616] placeholder:text-[#8D7B7B] focus:outline-none focus:border-[#540B0E] focus:ring-2 focus:ring-[#540B0E]/15 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-[#540B0E] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#6E5959] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full h-12 pl-10 pr-12 rounded-2xl bg-white/90 border border-[#540B0E]/15 text-sm text-[#261616] placeholder:text-[#8D7B7B] focus:outline-none focus:border-[#540B0E] focus:ring-2 focus:ring-[#540B0E]/15 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#6E5959] hover:text-[#540B0E] hover:bg-[#540B0E]/5"
                aria-label={
                  showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                }
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 mt-2 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-[#540B0E]/20 transition-all duration-150"
          >
            Masuk
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShowHelpModal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#335C67] hover:text-[#540B0E] underline underline-offset-4 py-2"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Lupa password atau butuh akun demo?</span>
          </button>
        </div>

        {/* Prototype demo account strip */}
        <div className="mt-5 pt-4 border-t border-[#540B0E]/10">
          <p className="text-xs font-semibold text-[#540B0E] mb-2">
            Akun Demo Prototipe (Penyimpanan Lokal)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {accounts.map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => fillDemoAccount(acc)}
                className="text-left p-2.5 rounded-xl bg-[#FFF3B0]/45 hover:bg-[#FFF3B0]/80 border border-[#E09F3E]/30 transition-colors"
              >
                <p className="text-xs font-bold text-[#540B0E] truncate">
                  {acc.name.split(' ')[0]} ({acc.username})
                </p>
                <p className="text-[11px] text-[#5A4646] tabular-nums">
                  Sandi: {acc.password}
                </p>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Help Modal */}
      {showHelpModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowHelpModal(false)}
        >
          <div
            className="w-full max-w-md glass-panel bg-white/95 rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#540B0E]/10">
              <h2 className="font-display text-lg font-bold text-[#540B0E]">
                Bantuan Masuk Aplikasi
              </h2>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="p-2 rounded-xl text-[#6E5959] hover:bg-[#540B0E]/10"
                aria-label="Tutup bantuan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#4A3838]">
              <p>
                Aplikasi SAPA saat ini berjalan sebagai prototipe interaktif dengan penyimpanan data lokal pada peramban Anda.
              </p>
              <p>
                Anda dapat mengklik salah satu akun demo di bawah ini untuk mengisi formulir masuk secara otomatis, atau menghubungi tim HR untuk pemulihan kata sandi pada versi produksi.
              </p>
              <div className="space-y-2 pt-1">
                {accounts.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => fillDemoAccount(acc)}
                    className="w-full text-left p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#FFF3B0]/50 border border-[#540B0E]/10 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-[#540B0E]">{acc.name}</p>
                      <p className="text-xs text-[#6E5959] tabular-nums">
                        Username: {acc.username} · Password: {acc.password}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#9E2A2B]">
                      Gunakan
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
