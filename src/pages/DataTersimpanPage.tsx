import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, FileText, Home, LogOut, Send } from 'lucide-react';
import { PageRoute, SavedSubmissionResult } from '../types/sapa';

interface DataTersimpanPageProps {
  result: SavedSubmissionResult;
  onBackToDashboard: () => void;
  onFinishLogout: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const DataTersimpanPage: React.FC<DataTersimpanPageProps> = ({
  result,
  onBackToDashboard,
  onFinishLogout,
  onNavigate,
}) => {
  const isAspirasi = result.kind === 'aspirasi';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-xl mx-auto glass-panel rounded-3xl p-7 sm:p-10 text-center shadow-xl"
    >
      {/* Icon matching Mockup #10 (green check) or Mockup #12 (gold paper airplane) */}
      {isAspirasi ? (
        <div className="w-24 h-24 rounded-full bg-[#FFF3B0]/70 border border-[#E09F3E]/35 flex items-center justify-center mx-auto text-[#E09F3E]">
          <Send className="w-11 h-11 -translate-x-0.5 translate-y-0.5" />
        </div>
      ) : (
        <div className="w-24 h-24 rounded-full bg-[#2E7D32]/12 border border-[#2E7D32]/25 flex items-center justify-center mx-auto text-[#2E7D32]">
          <CheckCircle2 className="w-12 h-12" />
        </div>
      )}

      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#540B0E] mt-6">
        {result.title}
      </h2>
      <p className="text-sm sm:text-base text-[#5A4646] mt-2 leading-relaxed">
        {result.subtitle}
      </p>

      {/* Summary Details */}
      <div className="mt-7 text-left rounded-2xl bg-[#FAF8F5] border border-[#540B0E]/10 p-5 space-y-3">
        <p className="text-xs font-bold text-[#540B0E] pb-2 border-b border-[#540B0E]/10">
          Ringkasan Data Tersimpan (Penyimpanan Lokal)
        </p>

        {result.detailRows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 text-sm"
          >
            <span className="text-[#6E5959] shrink-0">{row.label}</span>
            <span className="font-semibold text-[#261616] sm:text-right break-words">
              {row.value}
            </span>
          </div>
        ))}

        {result.fileName && !result.previewImageUrl && (
          <div className="flex items-center gap-2 pt-2 text-xs text-[#335C67] font-medium">
            <FileText className="w-4 h-4 shrink-0" />
            <span className="truncate">Lampiran: {result.fileName}</span>
          </div>
        )}

        {result.previewImageUrl && (
          <div className="pt-2">
            <p className="text-xs text-[#6E5959] mb-1.5">
              Lampiran Gambar ({result.fileName || 'Pratinjau'})
            </p>
            <img
              src={result.previewImageUrl}
              alt="Lampiran data tersimpan"
              className="w-full max-h-48 object-contain rounded-xl border border-[#540B0E]/10 bg-white"
            />
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="flex-1 h-12 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#540B0E]/20 transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigate(isAspirasi ? PageRoute.ASPIRASI : PageRoute.ABSENSI)
          }
          className="h-12 px-5 rounded-2xl bg-white border border-[#540B0E]/15 hover:bg-[#FFF3B0]/40 text-[#540B0E] font-semibold text-sm transition-colors"
        >
          Lihat Riwayat
        </button>
      </div>

      <button
        type="button"
        onClick={onFinishLogout}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E5959] hover:text-[#9E2A2B] py-2"
      >
        <LogOut className="w-3.5 h-3.5" />
        <span>Selesai & Keluar Aplikasi</span>
      </button>
    </motion.div>
  );
};
