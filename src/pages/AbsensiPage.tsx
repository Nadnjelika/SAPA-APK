import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CalendarCheck,
  Camera,
  ChevronRight,
  FileText,
  Plane,
  PlusSquare,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  AttendanceRecord,
  AttendanceType,
  EmployeeAccount,
  SavedSubmissionResult,
} from '../types/sapa';
import {
  formatIndonesianDate,
  formatIndonesianTime,
  getTodayIsoDate,
} from '../utils/storage';

interface AbsensiPageProps {
  user: EmployeeAccount;
  history: AttendanceRecord[];
  onSubmitAttendance: (
    record: Omit<AttendanceRecord, 'id' | 'employeeId' | 'employeeName'>,
    summary: SavedSubmissionResult
  ) => void;
}

export const AbsensiPage: React.FC<AbsensiPageProps> = ({
  user,
  history,
  onSubmitAttendance,
}) => {
  const [selectedType, setSelectedType] = useState<AttendanceType | null>(null);
  const [now, setNow] = useState<Date>(() => new Date());

  // Form states for Sakit / Izin
  const [dateValue, setDateValue] = useState<string>(() => getTodayIsoDate());
  const [notes, setNotes] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [fileDataUrl, setFileDataUrl] = useState<string>('');
  const [fileType, setFileType] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const userHistory = history.filter((item) => item.employeeId === user.id);

  const resetForm = () => {
    setDateValue(getTodayIsoDate());
    setNotes('');
    setFileName('');
    setFileDataUrl('');
    setFileType('');
    setValidationError('');
  };

  const handleSelectType = (type: AttendanceType) => {
    resetForm();
    setSelectedType(type);
  };

  const processSelectedFile = (file: File) => {
    const maxSizeBytes = 5 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setValidationError('Ukuran berkas maksimal 5 MB.');
      return;
    }

    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/pdf',
    ];
    if (file.type && !allowed.includes(file.type)) {
      setValidationError(
        'Format file tidak didukung. Gunakan JPG, PNG, WEBP, atau PDF.'
      );
      return;
    }

    setValidationError('');
    setFileName(file.name);
    setFileType(file.type || 'application/octet-stream');

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const handleConfirmHadir = () => {
    const submitDate = getTodayIsoDate();
    const submittedAt = `${formatIndonesianDate(now)}, ${formatIndonesianTime(now)}`;
    onSubmitAttendance(
      {
        type: AttendanceType.HADIR,
        date: submitDate,
        submittedAt,
        notes: 'Kehadiran harian dikonfirmasi melalui portal SAPA.',
      },
      {
        kind: 'absensi',
        title: 'Data Tersimpan',
        subtitle: 'Kehadiran Anda hari ini telah berhasil dicatat pada penyimpanan lokal prototipe.',
        detailRows: [
          { label: 'Nama Karyawan', value: user.name },
          { label: 'Status Kehadiran', value: 'Hadir' },
          { label: 'Tanggal', value: formatIndonesianDate(now) },
          { label: 'Waktu Konfirmasi', value: formatIndonesianTime(now) },
        ],
      }
    );
  };

  const handleSubmitLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;

    if (!dateValue) {
      setValidationError('Silakan pilih tanggal absensi terlebih dahulu.');
      return;
    }
    if (notes.trim().length < 5) {
      setValidationError(
        selectedType === AttendanceType.SAKIT
          ? 'Mohon isi keterangan sakit dengan jelas (minimal 5 karakter).'
          : 'Mohon isi alasan izin dengan jelas (minimal 5 karakter).'
      );
      return;
    }
    if (!fileName || !fileDataUrl) {
      setValidationError(
        'Bukti pendukung (foto atau surat) wajib diunggah sebelum mengirim.'
      );
      return;
    }

    const submittedAt = `${formatIndonesianDate(now)}, ${formatIndonesianTime(now)}`;
    const isImage = fileType.startsWith('image/');

    onSubmitAttendance(
      {
        type: selectedType,
        date: dateValue,
        submittedAt,
        notes: notes.trim(),
        fileName,
        fileDataUrl,
        fileType,
      },
      {
        kind: 'absensi',
        title: 'Data Tersimpan',
        subtitle: `Pengajuan ${selectedType.toLowerCase()} Anda beserta bukti pendukung telah berhasil disimpan.`,
        detailRows: [
          { label: 'Nama Karyawan', value: user.name },
          { label: 'Jenis Absensi', value: selectedType },
          { label: 'Tanggal Pengajuan', value: formatIndonesianDate(dateValue) },
          { label: 'Keterangan', value: notes.trim() },
          { label: 'Waktu Kirim', value: submittedAt },
        ],
        previewImageUrl: isImage ? fileDataUrl : undefined,
        fileName,
      }
    );
  };

  // SUBVIEW: HADIR (Mockup #8)
  if (selectedType === AttendanceType.HADIR) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => setSelectedType(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel text-sm font-semibold text-[#540B0E] hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Pilih Status Kehadiran Lain</span>
        </button>

        <div className="glass-panel rounded-3xl p-7 sm:p-10 text-center">
          <div className="w-24 h-24 rounded-full bg-[#FFF3B0]/60 border border-[#E09F3E]/30 flex items-center justify-center mx-auto text-[#540B0E]">
            <CalendarCheck className="w-12 h-12" />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#540B0E] mt-6">
            Konfirmasi Kehadiran
          </h2>
          <p className="text-sm sm:text-base text-[#5A4646] mt-2 max-w-md mx-auto leading-relaxed">
            Silakan lakukan absensi hari ini dengan menekan tombol di bawah.
          </p>

          <div className="mt-6 p-5 rounded-2xl bg-[#FAF8F5] border border-[#540B0E]/10 inline-flex flex-col items-center gap-1 min-w-[260px]">
            <p className="text-xs font-medium text-[#335C67]">
              Tanggal & Waktu Saat Ini
            </p>
            <p className="text-base font-bold text-[#261616] tabular-nums">
              {formatIndonesianDate(now)}
            </p>
            <p className="font-display text-2xl font-bold text-[#9E2A2B] tabular-nums">
              {new Intl.DateTimeFormat('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
              }).format(now)}{' '}
              WIB
            </p>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={handleConfirmHadir}
              className="sapa-btn-feedback w-full sm:w-auto min-w-[240px] h-12 px-8 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] text-white font-semibold text-sm shadow-lg shadow-[#540B0E]/20"
            >
              Absen Sekarang
            </button>
          </div>
        </div>
      </div>
    );
  }

  // SUBVIEW: SAKIT OR IZIN FORM (Mockup #9)
  if (
    selectedType === AttendanceType.SAKIT ||
    selectedType === AttendanceType.IZIN
  ) {
    const isSakit = selectedType === AttendanceType.SAKIT;
    const isPreviewImage = fileType.startsWith('image/');

    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => setSelectedType(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel text-sm font-semibold text-[#540B0E] hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Pilihan Absensi</span>
        </button>

        <form
          onSubmit={handleSubmitLeave}
          className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
          noValidate
        >
          <div className="pb-4 border-b border-[#540B0E]/10">
            <h2 className="font-display text-2xl font-bold text-[#540B0E]">
              Formulir Pengajuan {selectedType}
            </h2>
            <p className="text-sm text-[#6E5959] mt-1">
              Lengkapi tanggal, alasan, serta unggah foto atau surat bukti pendukung.
            </p>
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

          {/* Tanggal */}
          <div>
            <label
              htmlFor="absensi-tanggal"
              className="block text-sm font-semibold text-[#261616] mb-1.5"
            >
              Pilih Tanggal <span className="text-[#9E2A2B]">*</span>
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#540B0E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="absensi-tanggal"
                type="date"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
                className="w-full h-12 pl-10 pr-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm text-[#261616] tabular-nums focus:outline-none focus:border-[#540B0E] focus:ring-2 focus:ring-[#540B0E]/15"
              />
            </div>
          </div>

          {/* Keterangan */}
          <div>
            <label
              htmlFor="absensi-keterangan"
              className="block text-sm font-semibold text-[#261616] mb-1.5"
            >
              {isSakit ? 'Keterangan Sakit' : 'Alasan Izin'}{' '}
              <span className="text-[#9E2A2B]">*</span>
            </label>
            <textarea
              id="absensi-keterangan"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isSakit
                  ? 'Contoh: Demam tinggi dan disarankan istirahat oleh dokter selama 1 hari.'
                  : 'Contoh: Izin keperluan keluarga mendesak / pengurusan dokumen resmi.'
              }
              className="w-full p-4 rounded-2xl bg-white border border-[#540B0E]/15 text-sm text-[#261616] placeholder:text-[#8D7B7B] focus:outline-none focus:border-[#540B0E] focus:ring-2 focus:ring-[#540B0E]/15 resize-y"
            />
          </div>

          {/* Upload Bukti */}
          <div>
            <label className="block text-sm font-semibold text-[#261616] mb-1.5">
              Unggah Bukti (Foto/Surat) <span className="text-[#9E2A2B]">*</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />

            {!fileDataUrl ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`rounded-2xl border-2 border-dashed p-7 text-center cursor-pointer transition-colors ${
                  isDragging
                    ? 'border-[#540B0E] bg-[#FFF3B0]/40'
                    : 'border-[#540B0E]/25 bg-white/75 hover:bg-white'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#540B0E]/10 text-[#540B0E] flex items-center justify-center mx-auto">
                  <Camera className="w-6 h-6" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#540B0E]">
                  Pilih Gambar atau Surat
                </p>
                <p className="mt-1 text-xs text-[#6E5959]">
                  atau seret file ke sini (JPG, PNG, PDF maks. 5 MB)
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#335C67]/25 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#335C67]/12 text-[#335C67] flex items-center justify-center shrink-0">
                      {isPreviewImage ? (
                        <UploadCloud className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#261616] truncate">
                        {fileName}
                      </p>
                      <p className="text-xs text-[#335C67]">
                        Siap dikirim (pratinjau lokal)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFileName('');
                      setFileDataUrl('');
                      setFileType('');
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="p-2 rounded-xl text-[#9E2A2B] hover:bg-[#9E2A2B]/10 transition-colors"
                    aria-label="Hapus file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {isPreviewImage && (
                  <div className="overflow-hidden rounded-xl border border-[#540B0E]/10 bg-[#FAF8F5]">
                    <img
                      src={fileDataUrl}
                      alt="Pratinjau bukti absensi"
                      className="w-full max-h-60 object-contain mx-auto"
                    />
                  </div>
                )}
              </div>
            )}

            <p className="mt-2 text-xs text-[#6E5959]">
              Pastikan foto atau surat keterangan yang diunggah terlihat jelas dan sesuai ketentuan perusahaan.
            </p>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-[#540B0E]/20 transition-all"
          >
            Kirim
          </button>
        </form>
      </div>
    );
  }

  // MAIN ABSENSI MENU + HISTORY (Mockup #7)
  return (
    <div className="space-y-7">
      <div className="glass-panel rounded-3xl p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold text-[#540B0E]">
          Layanan Absensi Karyawan
        </h2>
        <p className="text-sm text-[#6E5959] mt-1">
          Pilih salah satu status kehadiran di bawah ini untuk melakukan pencatatan hari ini.
        </p>
      </div>

      {/* 3 Status Options matching Mockup #7 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {/* HADIR (Primary Maroon/Brick card) */}
        <button
          type="button"
          onClick={() => handleSelectType(AttendanceType.HADIR)}
          className="sapa-card-hover text-left rounded-3xl p-6 bg-gradient-to-br from-[#540B0E] to-[#9E2A2B] text-white shadow-lg flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white text-[#540B0E] flex items-center justify-center shrink-0 shadow-sm">
              <CalendarCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold">Hadir</h3>
              <p className="text-xs sm:text-sm text-[#FFF3B0]/90 mt-0.5">
                Konfirmasi kehadiran hari ini
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#FFF3B0] shrink-0" />
        </button>

        {/* SAKIT (Teal accent) */}
        <button
          type="button"
          onClick={() => handleSelectType(AttendanceType.SAKIT)}
          className="sapa-card-hover text-left glass-panel rounded-3xl p-6 hover:border-[#335C67]/40 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#335C67] text-white flex items-center justify-center shrink-0">
              <PlusSquare className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#261616]">
                Sakit
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5959] mt-0.5">
                Ajukan izin sakit & unggah surat
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#8D7B7B] shrink-0" />
        </button>

        {/* IZIN (Teal/Gold accent) */}
        <button
          type="button"
          onClick={() => handleSelectType(AttendanceType.IZIN)}
          className="sapa-card-hover text-left glass-panel rounded-3xl p-6 hover:border-[#E09F3E]/50 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E09F3E]/25 text-[#540B0E] flex items-center justify-center shrink-0">
              <Plane className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#261616]">
                Izin
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5959] mt-0.5">
                Ajukan izin lainnya & bukti
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#8D7B7B] shrink-0" />
        </button>
      </div>

      {/* PERSISTED ATTENDANCE HISTORY */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#540B0E]/10">
          <div>
            <h3 className="font-display text-lg font-bold text-[#540B0E]">
              Riwayat Absensi Tersimpan
            </h3>
            <p className="text-xs text-[#6E5959] mt-0.5">
              Catatan kehadiran yang telah Anda kirim pada prototipe lokal ini.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#335C67] tabular-nums">
            Total: {userHistory.length} catatan
          </span>
        </div>

        {userHistory.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#6E5959]">
            Belum ada data absensi yang tersimpan.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-[#540B0E]/8">
            {userHistory.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#261616]">
                    {item.type} ·{' '}
                    <span className="font-medium text-[#540B0E] tabular-nums">
                      {formatIndonesianDate(item.date)}
                    </span>
                  </p>
                  <p className="text-sm text-[#5A4646] mt-0.5">{item.notes}</p>
                  <p className="text-xs text-[#6E5959] mt-1 tabular-nums">
                    Dikirim: {item.submittedAt}
                    {item.fileName ? ` · Lampiran: ${item.fileName}` : ''}
                  </p>
                </div>

                {item.fileDataUrl && item.fileType?.startsWith('image/') && (
                  <img
                    src={item.fileDataUrl}
                    alt={`Bukti ${item.type}`}
                    className="w-16 h-16 rounded-xl object-cover border border-[#540B0E]/15 shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
