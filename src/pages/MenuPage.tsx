import React from 'react';
import { motion } from 'motion/react';
import {
  ChevronRight,
  Clock,
  Megaphone,
  Newspaper,
} from 'lucide-react';
import { PageRoute } from '../types/sapa';

interface MenuPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ onNavigate }) => {
  const menuCards = [
    {
      page: PageRoute.INFORMASI,
      title: 'Informasi',
      description: 'Lihat informasi atau pengumuman terbaru perusahaan.',
      actionLabel: 'Buka Informasi',
      icon: Newspaper,
      iconContainer: 'bg-[#540B0E] text-[#FFF3B0]',
      buttonStyle: 'bg-[#540B0E] hover:bg-[#9E2A2B] text-white',
    },
    {
      page: PageRoute.ABSENSI,
      title: 'Absensi',
      description:
        'Pilih kehadiran (Hadir, Sakit, atau Izin) dan unggah bukti pendukung berupa foto atau surat.',
      actionLabel: 'Buka Absensi',
      icon: Clock,
      iconContainer: 'bg-[#335C67] text-white',
      buttonStyle: 'bg-[#335C67] hover:bg-[#274851] text-white',
    },
    {
      page: PageRoute.ASPIRASI,
      title: 'Aspirasi',
      description:
        'Kirim pesan aspirasi, kritik, saran, atau masukan kepada perusahaan serta dapat menyertakan bukti gambar.',
      actionLabel: 'Kirim Aspirasi',
      icon: Megaphone,
      iconContainer: 'bg-[#E09F3E] text-[#540B0E]',
      buttonStyle: 'bg-[#9E2A2B] hover:bg-[#540B0E] text-white',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold text-[#540B0E]">
          Menu Layanan SAPA
        </h2>
        <p className="text-sm text-[#6E5959] mt-1">
          Pilih salah satu layanan utama karyawan di bawah ini untuk memulai.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {menuCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.page}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel sapa-card-hover rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${card.iconContainer}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#8D7B7B]" />
                </div>

                <h3 className="font-display text-xl font-bold text-[#261616] mt-5">
                  {card.title}
                </h3>
                <p className="text-sm text-[#5A4646] mt-2 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(card.page)}
                className={`sapa-btn-feedback mt-6 w-full py-3 px-4 rounded-2xl text-sm font-semibold ${card.buttonStyle}`}
              >
                {card.actionLabel}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
