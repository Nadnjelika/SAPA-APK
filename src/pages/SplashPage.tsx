import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  LogIn,
  Megaphone,
  Menu as MenuIcon,
  Newspaper,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { SapaEmblem, SapaLockup } from '../components/SapaLogo';

gsap.registerPlugin(ScrollTrigger);

interface SplashPageProps {
  onContinue: () => void;
}

const DECK_CARDS = [
  {
    number: '01',
    title: 'Absensi Harian & Pengajuan Izin Digital',
    summary:
      'Catat kehadiran Hadir secara langsung atau ajukan Sakit dan Izin dengan unggahan bukti foto maupun surat resmi dalam satu alur terstruktur.',
    detail:
      'Setiap pengiriman tersimpan rapi dengan tanggal, waktu, dan pratinjau dokumen sehingga memudahkan koordinasi antara karyawan dan tim pengelola SDM.',
    accentBg: 'bg-[#540B0E] text-white',
    badgeColor: 'text-[#FFF3B0]',
    borderAccent: 'border-[#540B0E]/20',
    icon: CalendarCheck,
    highlights: [
      'Konfirmasi Hadir instan dengan pencatatan waktu lokal',
      'Unggah foto surat dokter atau bukti izin secara langsung',
      'Riwayat kehadiran terdata rapi dan mudah ditinjau ulang',
    ],
  },
  {
    number: '02',
    title: 'Pusat Informasi & Pengumuman Resmi',
    summary:
      'Akses pengumuman kebijakan terbaru, jadwal pemeliharaan sistem, edaran cuti bersama, serta agenda kegiatan internal perusahaan tanpa tertinggal.',
    detail:
      'Dilengkapi kategori Pengumuman dan Kegiatan serta fitur pencarian cepat agar seluruh karyawan menerima informasi yang akurat dari satu sumber resmi.',
    accentBg: 'bg-[#335C67] text-white',
    badgeColor: 'text-[#FFF3B0]',
    borderAccent: 'border-[#335C67]/20',
    icon: Newspaper,
    highlights: [
      'Filter pengumuman berdasarkan kategori dan kata kunci',
      'Tampilan detail artikel lengkap dengan poin penting',
      'Notifikasi pengumuman baru langsung dari bilah atas',
    ],
  },
  {
    number: '03',
    title: 'Saluran Aspirasi & Masukan Karyawan',
    summary:
      'Sampaikan kritik konstruktif, ide perbaikan fasilitas, maupun saran lingkungan kerja secara aman dengan dukungan lampiran gambar opsional.',
    detail:
      'Setiap aspirasi yang dikirim langsung mendapatkan ringkasan konfirmasi dan tersimpan dalam daftar riwayat kiriman karyawan.',
    accentBg: 'bg-[#9E2A2B] text-white',
    badgeColor: 'text-[#FFF3B0]',
    borderAccent: 'border-[#9E2A2B]/20',
    icon: Megaphone,
    highlights: [
      'Formulir terarah dengan judul dan pesan aspirasi',
      'Dukungan unggah foto kondisi lapangan sebagai lampiran',
      'Halaman konfirmasi resmi setelah aspirasi berhasil dikirim',
    ],
  },
  {
    number: '04',
    title: 'Dirancang Responsif untuk Mobile & Desktop',
    summary:
      'Nyaman digunakan dari layar smartphone saat berada di lapangan maupun dari dasbor desktop ketika bekerja di meja kantor.',
    detail:
      'Navigasi bawah yang ergonomis pada perangkat seluler dan bilah samping terstruktur pada layar lebar memastikan seluruh layanan selalu dalam jangkauan.',
    accentBg: 'bg-[#E09F3E] text-[#540B0E]',
    badgeColor: 'text-[#540B0E]',
    borderAccent: 'border-[#E09F3E]/35',
    icon: Smartphone,
    highlights: [
      'Antarmuka mobile-first dengan navigasi cepat 4 layanan utama',
      'Dasbor desktop lengkap dengan ringkasan aktivitas karyawan',
      'Identitas visual formal dan mudah dibaca di berbagai ukuran layar',
    ],
  },
];

export const SplashPage: React.FC<SplashPageProps> = ({ onContinue }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tickerSectionRef = useRef<HTMLElement | null>(null);
  const tickerTrackRef = useRef<HTMLDivElement | null>(null);
  const deckSectionRef = useRef<HTMLElement | null>(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Multi-layer Parallax on Hero Background & Shapes
      gsap.to('.parallax-skyline', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.parallax-blob-gold', {
        y: -110,
        x: 35,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.parallax-blob-teal', {
        y: 95,
        x: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.parallax-hero-card', {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 2. Horizontal Continuous Ticker-Tape ScrollTrigger
      const track = tickerTrackRef.current;
      const tickerSection = tickerSectionRef.current;
      if (track && tickerSection) {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 80);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: tickerSection,
            start: 'top top',
            end: () => `+=${Math.max(900, getScrollDistance())}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      }

      // 3. Sticky Deck-of-Cards Stacking Effect (Information Section)
      const deckCards = gsap.utils.toArray<HTMLElement>('.deck-stack-card');
      deckCards.forEach((card, index) => {
        if (index === deckCards.length - 1) return;
        const nextCard = deckCards[index + 1];
        gsap.to(card, {
          scale: 0.93 - (deckCards.length - 1 - index) * 0.012,
          opacity: 0.84,
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 78%',
            end: 'top 22%',
            scrub: true,
          },
        });
      });

      // 4. Very Visible Scroll-Triggered Fade + Slide Animations
      gsap.utils.toArray<HTMLElement>('.reveal-on-scroll').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 54, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.reveal-slide-left').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -48 },
          {
            opacity: 1,
            x: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#FAF8F5] text-[#261616] relative overflow-x-clip"
    >
      {/* STICKY GLASS NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'glass-nav border-b shadow-md py-3'
            : 'bg-[#FAF8F5]/70 backdrop-blur-md border-b border-[#540B0E]/8 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-6">
          <a
            href="#beranda-hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('beranda-hero');
            }}
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#540B0E] rounded-xl"
          >
            <SapaLockup compact />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#4A3838]"
            aria-label="Navigasi Landing Page"
          >
            <button
              type="button"
              onClick={() => scrollToSection('beranda-hero')}
              className="hover:text-[#540B0E] transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('aliran-sapa')}
              className="hover:text-[#540B0E] transition-colors whitespace-nowrap shrink-0"
            >
              Tentang SAPA
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('informasi-layanan')}
              className="hover:text-[#540B0E] transition-colors whitespace-nowrap shrink-0"
            >
              Layanan
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('keunggulan-karyawan')}
              className="hover:text-[#540B0E] transition-colors whitespace-nowrap shrink-0"
            >
              Keunggulan
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onContinue}
              className="sapa-btn-feedback inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk SAPA</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl glass-panel text-[#540B0E]"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Smooth Mobile Dropdown Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-200 ${
            mobileMenuOpen ? 'max-h-64 opacity-100 pt-3 pb-2' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 flex flex-col gap-1.5">
            {[
              { id: 'beranda-hero', label: 'Beranda' },
              { id: 'aliran-sapa', label: 'Tentang SAPA' },
              { id: 'informasi-layanan', label: 'Layanan Utama' },
              { id: 'keunggulan-karyawan', label: 'Keunggulan Karyawan' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-4 py-2.5 rounded-xl bg-white/80 hover:bg-[#FFF3B0]/50 text-sm font-semibold text-[#540B0E]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* SECTION 1: PARALLAX HERO PROMOTING SAPA */}
      <section
        id="beranda-hero"
        className="hero-section relative min-h-[92vh] pt-24 pb-16 flex items-center justify-center overflow-hidden"
      >
        {/* Parallax Ambient Blobs & Corporate Skyline */}
        <div
          className="parallax-blob-gold absolute -top-16 right-[-4%] w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-[#FFF3B0]/70 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="parallax-blob-teal absolute bottom-10 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#335C67]/16 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-[#E09F3E]/18 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Parallax Skyline Vector */}
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMax slice"
          className="parallax-skyline pointer-events-none absolute bottom-0 left-0 w-full h-[54%] opacity-[0.1] text-[#540B0E]"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="40" y="160" width="90" height="260" rx="2" />
          <rect x="145" y="110" width="110" height="310" rx="2" />
          <rect x="275" y="190" width="85" height="230" rx="2" />
          <rect x="380" y="70" width="130" height="350" rx="2" />
          <rect x="530" y="140" width="95" height="280" rx="2" />
          <rect x="645" y="95" width="115" height="325" rx="2" />
          <rect x="780" y="175" width="95" height="245" rx="2" />
          <rect x="895" y="60" width="140" height="360" rx="2" />
          <rect x="1055" y="145" width="110" height="275" rx="2" />
        </svg>

        {/* Bottom Maroon/Gold/Teal Wave */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-24 md:h-32"
          aria-hidden="true"
        >
          <path
            d="M0,150 C340,100 690,190 1050,135 C1220,110 1340,75 1440,45 L1440,200 L0,200 Z"
            fill="#335C67"
            opacity="0.9"
          />
          <path
            d="M0,172 C360,130 760,195 1140,120 C1280,92 1375,65 1440,48 L1440,200 L0,200 Z"
            fill="#E09F3E"
            opacity="0.88"
          />
          <path
            d="M0,182 C380,144 780,202 1170,130 C1295,107 1380,84 1440,66 L1440,200 L0,200 Z"
            fill="#540B0E"
          />
        </svg>

        {/* Hero Foreground Card */}
        <div className="parallax-hero-card relative z-10 max-w-5xl mx-auto px-4 sm:px-8 w-full">
          <div className="glass-panel rounded-3xl p-7 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 mb-3">
                <SapaEmblem className="w-16 h-11" />
                <span className="text-xs sm:text-sm font-semibold text-[#335C67]">
                  Portal Internal Karyawan Perusahaan
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#540B0E] tracking-tight leading-[1.08]">
                SAPA
              </h1>
              <p className="mt-2 font-display text-lg sm:text-2xl font-semibold text-[#9E2A2B]">
                Sarana Absensi, Penyampaian Informasi dan Aspirasi
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#4A3838] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Satu portal terpadu yang memudahkan setiap karyawan melakukan pencatatan kehadiran harian, memantau pengumuman resmi perusahaan, dan menyalurkan aspirasi demi lingkungan kerja yang lebih baik.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={onContinue}
                  className="sapa-btn-feedback inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#540B0E] hover:bg-[#9E2A2B] text-white font-semibold text-sm sm:text-base"
                >
                  <span>Mulai Masuk</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('aliran-sapa')}
                  className="sapa-card-hover inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/90 border border-[#540B0E]/15 text-[#540B0E] font-semibold text-sm sm:text-base"
                >
                  <span>Jelajahi SAPA</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right visual preview strip inside hero */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
              {[
                {
                  icon: Clock,
                  title: 'Absensi Hadir, Sakit & Izin',
                  desc: 'Konfirmasi cepat lengkap dengan unggah surat atau foto pendukung.',
                  tint: 'bg-[#540B0E] text-[#FFF3B0]',
                },
                {
                  icon: Newspaper,
                  title: 'Informasi Resmi Perusahaan',
                  desc: 'Edaran HR, jadwal kegiatan, dan pengumuman internal terkini.',
                  tint: 'bg-[#335C67] text-white',
                },
                {
                  icon: Megaphone,
                  title: 'Saluran Aspirasi Karyawan',
                  desc: 'Sampaikan saran dan masukan dengan bukti gambar secara mudah.',
                  tint: 'bg-[#E09F3E] text-[#540B0E]',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="sapa-card-hover p-4 rounded-2xl bg-white/85 border border-[#540B0E]/10 flex items-start gap-3.5"
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.tint}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-sans text-sm font-bold text-[#261616]">
                        {item.title}
                      </h2>
                      <p className="text-xs text-[#6E5959] mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HORIZONTAL CONTINUOUS TEXT FLOW TICKER TAPE (GSAP ScrollTrigger) */}
      <section
        id="aliran-sapa"
        ref={tickerSectionRef}
        aria-label="Makna SAPA dalam Aliran Horizontal"
        className="relative min-h-[76vh] bg-[#540B0E] text-white flex flex-col justify-center overflow-hidden py-16"
      >
        {/* Subtle parallax wave backdrop inside maroon ticker band */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#E09F3E] blur-3xl" />
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#335C67] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 mb-8 w-full">
          <p className="text-xs sm:text-sm font-medium text-[#FFF3B0]/90">
            Gulir ke bawah untuk membaca rangkaian lengkap SAPA
          </p>
        </div>

        {/* Single Flex Container flowing continuously like a ticker tape */}
        <div className="relative z-10 w-full overflow-hidden">
          <div
            ref={tickerTrackRef}
            className="flex items-center whitespace-nowrap will-change-transform pl-6 sm:pl-16 pr-24"
          >
            {/* Word 1: SAPA */}
            <span className="font-display text-6xl sm:text-8xl lg:text-[7.5rem] font-bold tracking-tight text-[#FFF3B0]">
              SAPA
            </span>

            {/* Inline SVG curve acting as opening bracket / connector */}
            <svg
              viewBox="0 0 88 64"
              className="w-14 h-10 sm:w-20 sm:h-14 mx-4 sm:mx-8 shrink-0 text-[#E09F3E]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 52C22 14 54 12 82 44"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="82" cy="44" r="5" fill="#FFF3B0" />
            </svg>

            {/* Opening parenthesis + SARANA ABSENSI */}
            <span className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-white/95">
              (SARANA ABSENSI
            </span>

            {/* Inline icon acting as comma punctuation */}
            <span className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#9E2A2B] border-2 border-[#E09F3E] mx-5 sm:mx-10 shrink-0 shadow-lg">
              <CalendarCheck className="w-7 h-7 sm:w-10 sm:h-10 text-[#FFF3B0]" />
            </span>

            <span className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-[#FFF3B0]">
              ,
            </span>

            {/* Variable gap before PENYAMPAIAN INFORMASI */}
            <span className="ml-6 sm:ml-14 font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-white">
              PENYAMPAIAN INFORMASI
            </span>

            {/* Inline Teal curve + icon acting as visual conjunction */}
            <svg
              viewBox="0 0 110 52"
              className="w-20 h-10 sm:w-28 sm:h-12 mx-5 sm:mx-9 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 36C28 6 58 6 82 26C92 34 100 34 106 24"
                stroke="#335C67"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M12 42C36 16 62 16 88 34"
                stroke="#E09F3E"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            <span className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-[#335C67] border border-white/25 mr-6 sm:mr-12 shrink-0 shadow-lg">
              <Newspaper className="w-7 h-7 sm:w-10 sm:h-10 text-[#FFF3B0]" />
            </span>

            <span className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold italic text-[#E09F3E]">
              DAN
            </span>

            {/* Variable gap + inline Megaphone icon */}
            <span className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#E09F3E] text-[#540B0E] mx-5 sm:mx-10 shrink-0 shadow-lg">
              <Megaphone className="w-7 h-7 sm:w-10 sm:h-10" />
            </span>

            <span className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-white">
              ASPIRASI)
            </span>

            {/* Trailing inline emblem & wave punctuation */}
            <svg
              viewBox="0 0 120 56"
              className="w-24 h-12 sm:w-32 sm:h-14 ml-6 sm:ml-10 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 28C32 48 64 8 112 28"
                stroke="#FFF3B0"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>

            <span className="ml-4 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-lg sm:text-2xl font-semibold text-[#FFF3B0] shrink-0">
              <SapaEmblem className="w-10 h-7" light />
              <span>Terhubung untuk Lingkungan Kerja yang Lebih Baik</span>
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3: STICKY STACKING DECK-OF-CARDS INFORMATION SECTION (GSAP ScrollTrigger) */}
      <section
        id="informasi-layanan"
        ref={deckSectionRef}
        className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto"
      >
        <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs sm:text-sm font-semibold text-[#9E2A2B]">
            Informasi Layanan Internal
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#540B0E] mt-2">
            Semua Kebutuhan Karyawan dalam Satu Tumpukan Terpadu
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A4646] leading-relaxed">
            Gulir ke bawah untuk melihat bagaimana setiap modul SAPA saling melengkapi dalam mendukung aktivitas kerja harian karyawan.
          </p>
        </div>

        {/* Sticky Deck Stack Container */}
        <div className="space-y-8 pb-12">
          {DECK_CARDS.map((card, index) => {
            const Icon = card.icon;
            const stickyOffsetTop = 84 + index * 16;
            return (
              <article
                key={card.number}
                style={{ top: `${stickyOffsetTop}px` }}
                className={`deck-stack-card sticky glass-panel bg-white/95 rounded-3xl p-6 sm:p-9 border ${card.borderAccent} shadow-xl sapa-card-hover`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${card.accentBg}`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs sm:text-sm font-bold text-[#9E2A2B] tabular-nums">
                        Layanan {card.number}
                      </span>
                      <span className="text-xs text-[#6E5959]">
                        Portal SAPA
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#540B0E] mt-1.5">
                      {card.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-[#261616] leading-relaxed">
                      {card.summary}
                    </p>

                    <p className="mt-2 text-xs sm:text-sm text-[#6E5959] leading-relaxed">
                      {card.detail}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[#540B0E]/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {card.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs text-[#3D2B2B]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#335C67] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: PROMOTIONAL BENEFITS & SCROLL-TRIGGERED FADE/SLIDE CARDS */}
      <section
        id="keunggulan-karyawan"
        className="py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto"
      >
        <div className="reveal-slide-left max-w-2xl mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#335C67]">
            Mengapa Menggunakan SAPA?
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#540B0E] mt-2">
            Transparan, Rapi, dan Mendukung Kolaborasi Tim
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: FileCheck2,
              title: 'Bukti Absensi Terdokumentasi',
              desc: 'Pengajuan Sakit dan Izin disertai pratinjau foto atau surat keterangan sehingga proses administrasi lebih jelas.',
            },
            {
              icon: Users,
              title: 'Komunikasi Internal Satu Pintu',
              desc: 'Informasi perusahaan dan aspirasi karyawan mengalir dalam satu portal resmi tanpa tercampur pesan informal.',
            },
            {
              icon: ShieldCheck,
              title: 'Alur Kerja Sesuai Prosedur',
              desc: 'Mengikuti alur mulai, validasi masuk, pemilihan layanan, hingga konfirmasi data tersimpan dengan jalan kembali yang jelas.',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="reveal-on-scroll glass-panel sapa-card-hover rounded-3xl p-6 sm:p-7"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFF3B0]/70 text-[#540B0E] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#261616] mt-5">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm text-[#5A4646] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* FINAL CTA BANNER */}
        <div className="reveal-on-scroll mt-14 glass-maroon text-white rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
          <div
            className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#E09F3E]/25 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-xl mx-auto">
            <div className="flex justify-center mb-3">
              <SapaEmblem className="w-16 h-11" light />
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
              Siap Menggunakan Portal SAPA?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#FFF3B0]/90 leading-relaxed">
              Masuk dengan akun karyawan Anda untuk mencatat kehadiran hari ini, membaca pengumuman terbaru, atau mengirimkan aspirasi.
            </p>
            <button
              type="button"
              onClick={onContinue}
              className="sapa-btn-feedback mt-7 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-sm sm:text-base"
            >
              <span>Masuk ke Aplikasi SAPA</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#540B0E] text-[#FFF3B0]/90 py-7 px-6 text-center border-t border-[#E09F3E]/25">
        <p className="text-sm font-medium">
          SAPA — Terhubung untuk Lingkungan Kerja yang Lebih Baik
        </p>
      </footer>
    </div>
  );
};
