import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Home,
  Megaphone,
  Search,
  X,
} from 'lucide-react';
import {
  Announcement,
  AnnouncementCategory,
  PageRoute,
} from '../types/sapa';

interface InformasiPageProps {
  announcements: Announcement[];
  selectedAnnouncement: Announcement | null;
  onSelectAnnouncement: (ann: Announcement) => void;
  onClearSelected: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const InformasiPage: React.FC<InformasiPageProps> = ({
  announcements,
  selectedAnnouncement,
  onSelectAnnouncement,
  onClearSelected,
  onNavigate,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<AnnouncementCategory>(
    AnnouncementCategory.SEMUA
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAnnouncements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return announcements.filter((item) => {
      const matchesCategory =
        categoryFilter === AnnouncementCategory.SEMUA ||
        item.category === categoryFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [announcements, categoryFilter, searchQuery]);

  // DETAIL INFORMASI VIEW
  if (selectedAnnouncement) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClearSelected}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel text-sm font-semibold text-[#540B0E] hover:bg-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Informasi</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(PageRoute.DASHBOARD)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#540B0E] text-white text-sm font-semibold hover:bg-[#9E2A2B] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        <article className="glass-panel rounded-3xl p-6 sm:p-9">
          <p className="text-xs sm:text-sm font-medium text-[#335C67]">
            {selectedAnnouncement.category} · {selectedAnnouncement.publishedDate} ·{' '}
            {selectedAnnouncement.author}
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#540B0E] mt-2 leading-snug">
            {selectedAnnouncement.title}
          </h2>

          <p className="mt-4 text-base font-medium text-[#261616] leading-relaxed pb-5 border-b border-[#540B0E]/10">
            {selectedAnnouncement.summary}
          </p>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-[#3D2B2B] leading-relaxed">
            {selectedAnnouncement.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {selectedAnnouncement.highlights &&
            selectedAnnouncement.highlights.length > 0 && (
              <div className="mt-7 p-5 rounded-2xl bg-[#FFF3B0]/40 border border-[#E09F3E]/30">
                <h3 className="text-sm font-bold text-[#540B0E] mb-2.5">
                  Poin Penting Pengumuman
                </h3>
                <ul className="space-y-2 text-sm text-[#3D2B2B] list-disc pl-5">
                  {selectedAnnouncement.highlights.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            )}

          {selectedAnnouncement.attachmentLabel && (
            <div className="mt-6 pt-5 border-t border-[#540B0E]/10 flex items-center gap-3 text-sm text-[#335C67]">
              <FileText className="w-5 h-5 shrink-0" />
              <span className="font-medium truncate">
                Lampiran Referensi: {selectedAnnouncement.attachmentLabel}
              </span>
            </div>
          )}
        </article>
      </div>
    );
  }

  // LIST INFORMASI VIEW
  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#540B0E]">
              Informasi Perusahaan
            </h2>
            <p className="text-sm text-[#6E5959] mt-1">
              Pengumuman resmi, agenda kegiatan, dan pembaruan prosedur internal.
            </p>
          </div>

          {/* Interactive Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#6E5959] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pengumuman..."
              aria-label="Cari pengumuman"
              className="w-full h-11 pl-10 pr-9 rounded-2xl bg-white border border-[#540B0E]/15 text-sm text-[#261616] placeholder:text-[#8D7B7B] focus:outline-none focus:border-[#540B0E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#6E5959] hover:text-[#540B0E]"
                aria-label="Bersihkan pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Segmented Category Tabs matching Mockup #6 */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#540B0E]/8"
          role="tablist"
          aria-label="Filter kategori informasi"
        >
          {[
            AnnouncementCategory.SEMUA,
            AnnouncementCategory.PENGUMUMAN,
            AnnouncementCategory.KEGIATAN,
          ].map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#540B0E] text-white shadow-sm'
                    : 'text-[#540B0E] hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Announcements List */}
      {filteredAnnouncements.length === 0 ? (
        <div className="glass-panel rounded-3xl p-10 text-center">
          <p className="text-base font-semibold text-[#540B0E]">
            Tidak ada pengumuman yang sesuai dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter(AnnouncementCategory.SEMUA);
              setSearchQuery('');
            }}
            className="mt-4 px-5 py-2.5 rounded-2xl bg-[#540B0E] text-white text-sm font-semibold hover:bg-[#9E2A2B]"
          >
            Tampilkan Semua Informasi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAnnouncements.map((ann, idx) => (
            <motion.button
              key={ann.id}
              type="button"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectAnnouncement(ann)}
              className="text-left glass-panel sapa-card-hover rounded-3xl p-5 sm:p-6 hover:border-[#540B0E]/30 flex flex-col justify-between gap-4 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#9E2A2B]/12 text-[#9E2A2B] flex items-center justify-center shrink-0">
                  <Megaphone className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#6E5959]">
                    {ann.category} · {ann.publishedDate}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#261616] group-hover:text-[#540B0E] mt-1 leading-snug">
                    {ann.title}
                  </h3>
                  <p className="text-sm text-[#5A4646] mt-2 line-clamp-2 leading-relaxed">
                    {ann.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#540B0E]/8 text-xs font-semibold text-[#9E2A2B]">
                <span>Baca Selengkapnya</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
};
