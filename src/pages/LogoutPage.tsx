import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, LogIn } from 'lucide-react';
import { CorporateSkylineBackdrop, SapaEmblem } from '../components/SapaLogo';

interface LogoutPageProps {
  onBackToLogin: () => void;
}

export const LogoutPage: React.FC<LogoutPageProps> = ({ onBackToLogin }) => {
  return (
    <div className="min-h-screen relative bg-[#FAF8F5] flex flex-col justify-between overflow-hidden">
      <CorporateSkylineBackdrop className="absolute inset-0" />

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md glass-panel rounded-3xl p-8 sm:p-10 text-center shadow-xl"
        >
          <div className="flex justify-center">
            <SapaEmblem className="w-20 h-14" />
          </div>
          <h1 className="font-display text-4xl font-bold text-[#540B0E] mt-2">
            SAPA
          </h1>
          <p className="mt-2 text-sm font-medium text-[#540B0E]/85">
            Terhubung untuk Lingkungan Kerja yang Lebih Baik
          </p>

          <div className="mt-8 pt-7 border-t border-[#540B0E]/12">
            <div className="w-14 h-14 rounded-full bg-[#335C67]/12 text-[#335C67] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#261616] mt-4">
              Terima kasih
            </h2>
            <p className="text-sm text-[#6E5959] mt-2 leading-relaxed">
              Anda telah keluar dari aplikasi SAPA. Seluruh riwayat absensi dan aspirasi Anda tetap tersimpan dengan aman di penyimpanan lokal perangkat ini.
            </p>

            <button
              type="button"
              onClick={onBackToLogin}
              className="mt-7 w-full h-12 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#540B0E]/20 transition-all duration-150"
            >
              <LogIn className="w-4 h-4" />
              <span>Kembali ke Halaman Login</span>
            </button>
          </div>
        </motion.div>
      </div>

      <footer className="relative z-10 pb-5 px-6 text-center">
        <p className="text-xs text-[#FFF3B0]/90">
          SAPA — Portal Internal Karyawan Perusahaan
        </p>
      </footer>
    </div>
  );
};
