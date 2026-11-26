import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Megaphone,
  Trash2,
} from 'lucide-react';
import {
  AspirationRecord,
  EmployeeAccount,
  SavedSubmissionResult,
} from '../types/sapa';
import { formatIndonesianDate, formatIndonesianTime } from '../utils/storage';

interface AspirasiPageProps {
  user: EmployeeAccount;
  history: AspirationRecord[];
  onSubmitAspiration: (
    record: Omit<AspirationRecord, 'id' | 'employeeId' | 'employeeName'>,
    summary: SavedSubmissionResult
  ) => void;
}

export const AspirasiPage: React.FC<AspirasiPageProps> = ({
  user,
  history,
  onSubmitAspiration,
}) => {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileDataUrl, setFileDataUrl] = useState('');
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const userAspirations = history.filter((item) => item.employeeId === user.id);

  const handleImageSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setValidationError('Lampiran aspirasi hanya mendukung berkas gambar (JPG, PNG, WEBP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setValidationError('Ukuran gambar maksimal 5 MB.');
      return;
    }
    setValidationError('');
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4) {
      setValidationError('Judul aspirasi wajib diisi (minimal 4 karakter).');
      return;
    }
    if (message.trim().length < 10) {
      setValidationError('Isi pesan aspirasi wajib diisi dengan jelas (minimal 10 karakter).');
      return;
    }

    const now = new Date();
    const submittedAt = `${formatIndonesianDate(now)}, ${formatIndonesianTime(now)}`;

    onSubmitAspiration(
      {
        title: title.trim(),
        message: message.trim(),
        submittedAt,
        fileName: fileName || undefined,
        fileDataUrl: fileDataUrl || undefined,
      },
      {
        kind: 'aspirasi',
        title: 'Aspirasi Terkirim!',
        subtitle:
          'Terima kasih atas masukan Anda. Perusahaan akan segera meninjau dan menindaklanjuti aspirasi tersebut.',
        detailRows: [
          { label: 'Pengirim', value: user.name },
          { label: 'Judul Aspirasi', value: title.trim() },
          { label: 'Pesan Aspirasi', value: message.trim() },
          { label: 'Waktu Kirim', value: submittedAt },
        ],
        previewImageUrl: fileDataUrl || undefined,
        fileName: fileName || undefined,
      }
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      {/* ASPIRASI FORM (Mockup #11) */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-3 glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
        noValidate
      >
        <div className="flex items-start gap-3.5 pb-4 border-b border-[#540B0E]/10">
          <div className="w-12 h-12 rounded-2xl bg-[#E09F3E]/25 text-[#540B0E] flex items-center justify-center shrink-0">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#540B0E]">
              Sampaikan Aspirasi
            </h2>
            <p className="text-sm text-[#6E5959] mt-0.5">
              Kirim kritik membangun, saran fasilitas, atau masukan untuk kemajuan lingkungan kerja.
            </p>
          </div>
        </div>

        {validationError && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 flex items-start gap-3 text-[#7D1819]"
          >
            <AlertCircle className="w-5 h-5 text-[#9E2A2B] shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{validationError}</p>
          </div>
        )}

        <div>
          <label
            htmlFor="aspirasi-judul"
            className="block text-sm font-semibold text-[#261616] mb-1.5"
          >
            Judul Aspirasi <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="aspirasi-judul"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Usulan Perbaikan Ruang Istirahat Karyawan"
            className="w-full h-12 px-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm text-[#261616] placeholder:text-[#8D7B7B] focus:outline-none focus:border-[#540B0E] focus:ring-2 focus:ring-[#540B0E]/15"
          />
        </div>

        <div>
          <label
            htmlFor="aspirasi-pesan"
            className="block text-sm font-semibold text-[#261616] mb-1.5"
          >
            Pesan Anda <span className="text-[#9E2A2B]">*</span>
          </label>
          <textarea
            id="aspirasi-pesan"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis pesan aspirasi atau masukan..."
            className="w-full p-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm text-[#261616] placeholder:text-[#8D7B7B] focus:outline-none focus:border-[#540B0E] focus:ring-2 focus:ring-[#540B0E]/15 resize-y"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#261616] mb-1.5">
            Lampirkan Gambar (Opsional)
          </label>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImageSelect(file);
            }}
            className="hidden"
          />

          {!fileDataUrl ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-2xl border-2 border-dashed border-[#540B0E]/20 bg-white/75 hover:bg-white p-6 text-center transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#540B0E]/10 text-[#540B0E] flex items-center justify-center mx-auto">
                <Camera className="w-5 h-5" />
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#540B0E]">
                Pilih Gambar
              </p>
              <p className="mt-0.5 text-xs text-[#6E5959]">
                Foto kondisi lapangan atau ilustrasi pendukung (opsional)
              </p>
            </button>
          ) : (
            <div className="rounded-2xl border border-[#540B0E]/15 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#335C67] truncate">
                  {fileName}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFileName('');
                    setFileDataUrl('');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#9E2A2B] hover:bg-[#9E2A2B]/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
              <img
                src={fileDataUrl}
                alt="Pratinjau gambar aspirasi"
                className="w-full max-h-56 object-contain rounded-xl bg-[#FAF8F5]"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-[#540B0E]/20 transition-all"
        >
          Kirim Aspirasi
        </button>
      </form>

      {/* RIWAYAT ASPIRASI TERKIRIM */}
      <aside className="lg:col-span-2 glass-panel rounded-3xl p-6 space-y-4">
        <div className="pb-3 border-b border-[#540B0E]/10">
          <h3 className="font-display text-lg font-bold text-[#540B0E]">
            Aspirasi Terkirim Anda
          </h3>
          <p className="text-xs text-[#6E5959] mt-0.5">
            Daftar aspirasi yang telah disimpan secara lokal.
          </p>
        </div>

        {userAspirations.length === 0 ? (
          <p className="text-sm text-[#6E5959] py-6 text-center">
            Anda belum mengirimkan aspirasi.
          </p>
        ) : (
          <div className="space-y-4">
            {userAspirations.map((asp) => (
              <div
                key={asp.id}
                className="p-4 rounded-2xl bg-white/85 border border-[#540B0E]/10 space-y-2"
              >
                <p className="text-xs text-[#335C67] tabular-nums">
                  {asp.submittedAt}
                </p>
                <h4 className="font-semibold text-sm text-[#540B0E]">
                  {asp.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#4A3838] leading-relaxed">
                  {asp.message}
                </p>
                {asp.fileDataUrl && (
                  <img
                    src={asp.fileDataUrl}
                    alt={asp.title}
                    className="w-full max-h-36 object-cover rounded-xl border border-[#540B0E]/10 mt-2"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
};
