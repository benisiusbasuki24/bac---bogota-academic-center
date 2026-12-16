/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Download,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  HeartHandshake,
  Laptop,
  LayoutGrid,
  Menu,
  Moon,
  School,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  UploadCloud,
  Users,
  X,
} from 'lucide-react';

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  domainLabel: string;
  category: 'portal' | 'kepegawaian' | 'kurikulum' | 'perencanaan';
  categoryLabel: string;
  iconKey: string;
  tintClass: string;
  isExternal: boolean;
  details?: {
    summary: string;
    highlights: string[];
    updatedAt: string;
  };
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'website-bogota',
    title: 'Website Bogota',
    description: 'Situs web resmi sekolah untuk informasi publik dan profil institusi.',
    url: 'https://sdbopkrigondolayu.sch.id',
    domainLabel: 'sdbopkrigondolayu.sch.id',
    category: 'portal',
    categoryLabel: 'Portal Resmi',
    iconKey: 'Globe',
    tintClass:
      'bg-sky-50 text-sky-700 border-sky-200/70 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
    isExternal: true,
  },
  {
    id: 'sibogo',
    title: 'SIABOGO',
    description: 'Portal administrasi keuangan siswa dan GTK.',
    url: 'https://siabogo.vercel.app/',
    domainLabel: 'siabogo.vercel.app',
    category: 'portal',
    categoryLabel: 'Sistem Administrasi & Keuangan',
    iconKey: 'LayoutGrid',
    tintClass:
      'bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60',
    isExternal: true,
  },
  {
    id: 'arsipbogo',
    title: 'ARSIPBOGO',
    description: 'Kelola dokumen dan refleksi digital bagi GTK BOGOTA.',
    url: 'https://arsipbogo.vercel.app/',
    domainLabel: 'arsipbogo.vercel.app',
    category: 'portal',
    categoryLabel: 'Arsip & Dokumen',
    iconKey: 'UploadCloud',
    tintClass:
      'bg-violet-50 text-violet-700 border-violet-200/70 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60',
    isExternal: true,
  },
  {
    id: 'prebogo',
    title: 'PREBOGO',
    description: 'Portal presensi online bagi GTK BOGOTA.',
    url: 'https://prebogo.vercel.app',
    domainLabel: 'prebogo.vercel.app',
    category: 'kepegawaian',
    categoryLabel: 'Kepegawaian',
    iconKey: 'Users',
    tintClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    isExternal: true,
  },
  {
    id: 'ekinerja',
    title: 'Panduan E-Kinerja & SKP',
    description: 'Pedoman pengisian Sasaran Kinerja Pegawai dan evaluasi berkala.',
    url: '#kepegawaian',
    domainLabel: 'Pedoman Staf',
    category: 'kepegawaian',
    categoryLabel: 'Kepegawaian',
    iconKey: 'ShieldCheck',
    tintClass:
      'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/70',
    isExternal: false,
    details: {
      summary:
        'Panduan administratif penyusunan dan pelaporan kinerja berkala bagi seluruh pendidik dan tenaga kependidikan.',
      highlights: [
        'Alur pengisian Rencana Hasil Kerja (RHK) bulanan',
        'Daftar bukti dukung observasi kelas dan pengembangan kompetensi',
        'Tenggat pelaporan periode semester ganjil',
      ],
      updatedAt: 'November 2026',
    },
  },
  {
    id: 'soalator',
    title: 'Soal Generator',
    description: 'Asisten penyusunan kisi-kisi dan instrumen evaluasi pembelajaran standar.',
    url: 'https://soalator.vercel.app',
    domainLabel: 'soalator.vercel.app',
    category: 'kurikulum',
    categoryLabel: 'Kurikulum & Evaluasi',
    iconKey: 'Sparkles',
    tintClass:
      'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    isExternal: true,
  },
  {
    id: 'exambogo',
    title: 'EXAMBOGO',
    description: 'Portal Ujian Online untuk murid SD BOPKRI Gondolayu.',
    url: 'https://exambogo.vercel.app/',
    domainLabel: 'exambogo.vercel.app',
    category: 'kurikulum',
    categoryLabel: 'Evaluasi & Ujian',
    iconKey: 'GraduationCap',
    tintClass:
      'bg-cyan-50 text-cyan-700 border-cyan-200/70 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800/60',
    isExternal: true,
  },
  {
    id: 'bogotaclass',
    title: 'BOGOTACLASS',
    description: 'Portal belajar online, akses nilai & pengumpulan tugas murid BOGOTA.',
    url: 'https://bogotaclass.vercel.app/',
    domainLabel: 'bogotaclass.vercel.app',
    category: 'kurikulum',
    categoryLabel: 'Pembelajaran Digital',
    iconKey: 'Laptop',
    tintClass:
      'bg-teal-50 text-teal-700 border-teal-200/70 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800/60',
    isExternal: true,
  },
  {
    id: 'kurikulum-merdeka',
    title: 'Pusat Kurikulum & Modul Ajar',
    description: 'Referensi Capaian Pembelajaran (CP) dan perangkat ajar lintas fase.',
    url: '#kurikulum',
    domainLabel: 'Arsip Internal',
    category: 'kurikulum',
    categoryLabel: 'Kurikulum & Evaluasi',
    iconKey: 'BookOpen',
    tintClass:
      'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/70',
    isExternal: false,
    details: {
      summary:
        'Dokumentasi perangkat ajar terstruktur yang disiapkan untuk mendukung perencanaan pembelajaran di setiap tingkat kelas.',
      highlights: [
        'Capaian Pembelajaran (CP) dan Alur Tujuan Pembelajaran (ATP) terbaru',
        'Template Modul Ajar & RPP terdiferensiasi',
        'Panduan asesmen formatif dan sumatif',
      ],
      updatedAt: 'November 2026',
    },
  },
  {
    id: 'rkt-gen',
    title: 'RKT - RKS Gen',
    description: 'Penyusunan Rencana Kerja Tahunan & Rencana Kegiatan Sekolah otomatis.',
    url: 'https://rkt-generator.vercel.app',
    domainLabel: 'rkt-generator.vercel.app',
    category: 'perencanaan',
    categoryLabel: 'Perencanaan & Karakter',
    iconKey: 'FileText',
    tintClass:
      'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60',
    isExternal: true,
  },
  {
    id: 'kainpel',
    title: 'KAINPEL',
    description: 'Portal nilai kebopkrian kolaborasi guru dan orangtua.',
    url: 'https://kainpel.vercel.app',
    domainLabel: 'kainpel.vercel.app',
    category: 'perencanaan',
    categoryLabel: 'Perencanaan & Karakter',
    iconKey: 'HeartHandshake',
    tintClass:
      'bg-rose-50 text-rose-700 border-rose-200/70 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60',
    isExternal: true,
  },
  {
    id: 'kalender-pendidikan',
    title: 'KALDIK',
    description: 'Kalender pendidikan dan jadwal akademik resmi SD BOPKRI Gondolayu 2026/2027.',
    url: '#kalender',
    domainLabel: 'Agenda Resmi',
    category: 'perencanaan',
    categoryLabel: 'Kalender Akademik',
    iconKey: 'Calendar',
    tintClass:
      'bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/70',
    isExternal: false,
    details: {
      summary:
        'Rujukan jadwal operasional pendidikan tahun ajaran 2026/2027 untuk guru, pegawai, dan wali murid.',
      highlights: [
        'Penilaian Akhir Semester Ganjil: 1 – 12 Desember 2026',
        'Pembagian Rapor Semester Ganjil: 19 Desember 2026',
        'Awal Semester Genap: 4 Januari 2027',
      ],
      updatedAt: 'Semester Ganjil 2026/2027',
    },
  },
];

const QUICK_ACCESS_IDS = [
  'bogotaclass',
  'sibogo',
  'kainpel',
  'exambogo',
  'arsipbogo',
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem('bogota_theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const [activeFrameResource, setActiveFrameResource] = useState<ResourceItem | null>(null);
  const [selectedInternal, setSelectedInternal] = useState<ResourceItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('bogota_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSelectedInternal(null);
        setActiveFrameResource(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCopyUrl = async (item: ResourceItem, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleItemClick = (item: ResourceItem) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (item.isExternal) {
      setActiveFrameResource(item);
    } else {
      setSelectedInternal(item);
    }
  };

  const renderIcon = (key: string) => {
    const cls = 'w-4 h-4';
    switch (key) {
      case 'Globe':
        return <Globe className={cls} />;
      case 'GraduationCap':
        return <GraduationCap className={cls} />;
      case 'Laptop':
        return <Laptop className={cls} />;
      case 'LayoutGrid':
        return <LayoutGrid className={cls} />;
      case 'UploadCloud':
        return <UploadCloud className={cls} />;
      case 'Users':
        return <Users className={cls} />;
      case 'ShieldCheck':
        return <ShieldCheck className={cls} />;
      case 'Sparkles':
        return <Sparkles className={cls} />;
      case 'BookOpen':
        return <BookOpen className={cls} />;
      case 'FileText':
        return <FileText className={cls} />;
      case 'HeartHandshake':
        return <HeartHandshake className={cls} />;
      case 'Calendar':
        return <Calendar className={cls} />;
      default:
        return <Globe className={cls} />;
    }
  };

  const quickLaunchItems = QUICK_ACCESS_IDS.map((id) =>
    RESOURCES.find((r) => r.id === id)
  ).filter(Boolean) as ResourceItem[];

  const categories = [
    { key: 'portal', label: 'Portal & Utama' },
    { key: 'kepegawaian', label: 'Kepegawaian' },
    { key: 'kurikulum', label: 'Kurikulum & Evaluasi' },
    { key: 'perencanaan', label: 'Perencanaan & Karakter' },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#090D16] text-[#0F172A] dark:text-slate-100 transition-colors duration-150">
        {/* Top Bar */}
        <header
          ref={dropdownRef}
          className="sticky top-0 z-40 h-14 md:h-16 bg-white/90 dark:bg-[#090D16]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-2 sm:gap-4">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#top"
              className="font-[family-name:var(--font-display)] text-sm sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-white truncate min-w-0"
            >
              Bogota Academic Center
            </a>

            {/* Zone 2: Single-Line Categorized Dropdowns */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              <a
                href="#top"
                className="px-2.5 py-1.5 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0"
              >
                Beranda
              </a>

              {categories.map((cat) => {
                const catItems = RESOURCES.filter((r) => r.category === cat.key);
                const isOpen = openDropdown === cat.key;
                return (
                  <div key={cat.key} className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : cat.key)}
                      className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                        isOpen
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                          : 'hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute top-full left-0 mt-1.5 w-72 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50">
                        {catItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleItemClick(item)}
                            className="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-between gap-3 group"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-[#0B4F3C] dark:group-hover:text-emerald-400 truncate transition-colors">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                {item.description}
                              </p>
                            </div>
                            {item.isExternal ? (
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-slate-400 group-hover:text-[#0B4F3C] dark:group-hover:text-emerald-400" />
                            ) : (
                              <BookOpen className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Zone 3: Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <RealtimeVisitorStats />
              <PWAInstallHeaderBtn />
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                className="min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
                className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Slide-Down Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="lg:hidden fixed inset-x-0 top-14 md:top-16 z-30 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xl px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800"
              >
                Beranda Utama
              </button>

              {categories.map((cat) => {
                const catItems = RESOURCES.filter((r) => r.category === cat.key);
                return (
                  <div key={cat.key} className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3">
                      {cat.label}
                    </p>
                    <div className="space-y-1">
                      {catItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleItemClick(item)}
                          className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between"
                        >
                          <span>{item.title}</span>
                          {item.isExternal ? (
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                          ) : (
                            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Landing Content (SIABOGO-inspired split institutional card) */}
        <main
          id="top"
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
        >
          <div className="w-full max-w-5xl bg-white dark:bg-[#111827] rounded-3xl border border-slate-200/90 dark:border-slate-800/90 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.12)] dark:shadow-[0_16px_44px_-16px_rgba(0,0,0,0.55)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Institutional Identity Panel */}
            <section className="lg:col-span-5 bg-gradient-to-br from-[#0F2942] via-[#133857] to-[#0B4F3C] text-white p-8 sm:p-10 lg:p-12 flex flex-col items-center justify-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-2.5 shadow-md ring-4 ring-white/15 flex items-center justify-center shrink-0 overflow-hidden">
                {logoError ? (
                  <div className="w-full h-full rounded-full bg-emerald-50 flex flex-col items-center justify-center text-[#0F2942]">
                    <School className="w-10 h-10 text-emerald-700" />
                    <span className="text-[11px] font-bold tracking-tight mt-1">SD BOGOTA</span>
                  </div>
                ) : (
                  <img
                    src="/logo-bogota.png"
                    alt="Logo SD BOPKRI Gondolayu Yogyakarta"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              <h1 className="mt-7 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
                Bogota Academic Center
              </h1>
              <p className="mt-2 text-sm font-medium tracking-wide text-emerald-100">
                SD BOPKRI Gondolayu Yogyakarta
              </p>
              <p className="mt-3 text-xs text-slate-200/85 max-w-xs leading-relaxed">
                Portal layanan digital terpadu untuk presensi, administrasi keuangan, kolaborasi karakter, dan pengarsipan dokumen sekolah.
              </p>
            </section>

            {/* Right Quick Access Panel */}
            <section className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800/80">
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    Akses Cepat
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Pilih layanan utama di bawah untuk membuka langsung di dalam portal.
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                  {quickLaunchItems.length} layanan
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3">
                {quickLaunchItems.map((item) => {
                  const isCopied = copiedId === item.id;
                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleItemClick(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleItemClick(item);
                        }
                      }}
                      className="group relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC]/70 dark:bg-[#0B1120]/60 hover:bg-white dark:hover:bg-[#151E30] hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm px-4 py-3.5 transition-all duration-150 cursor-pointer flex items-center justify-between gap-3.5 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 dark:focus-visible:ring-emerald-400"
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${item.tintClass}`}
                        >
                          {renderIcon(item.iconKey)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#0B4F3C] dark:group-hover:text-emerald-400 transition-colors">
                              {item.title}
                            </h3>
                            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                              · {item.categoryLabel}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        {item.isExternal && (
                          <button
                            type="button"
                            onClick={(e) => handleCopyUrl(item, e)}
                            aria-label={`Salin tautan ${item.title}`}
                            title={isCopied ? 'Tautan tersalin' : 'Salin tautan'}
                            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                        <span className="min-h-[34px] min-w-[28px] flex items-center justify-center text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                          {item.isExternal ? (
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          ) : (
                            <BookOpen className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800/80 py-5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              Bogota Academic Center · SD BOPKRI Gondolayu
            </p>
            <p className="text-center sm:text-right">
              © {new Date().getFullYear()} Portal Layanan Internal · Developer:{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-300">MrBenrabas</span>{' '}
              (087716443331)
            </p>
          </div>
        </footer>

        {/* External Frame Viewer Modal */}
        <AnimatePresence>
          {activeFrameResource && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-50 flex flex-col bg-slate-950/70 backdrop-blur-xs p-2 sm:p-4 md:p-6"
              onClick={() => setActiveFrameResource(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="frame-modal-title"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col flex-1 w-full max-w-7xl mx-auto bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
              >
                {/* Frame Header */}
                <div className="h-14 px-4 sm:px-6 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${activeFrameResource.tintClass}`}
                    >
                      {renderIcon(activeFrameResource.iconKey)}
                    </div>
                    <div className="min-w-0">
                      <h3
                        id="frame-modal-title"
                        className="text-sm font-semibold text-slate-900 dark:text-white truncate"
                      >
                        {activeFrameResource.title}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {activeFrameResource.url}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={activeFrameResource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>Buka Tab Baru</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveFrameResource(null)}
                      aria-label="Tutup bingkai"
                      className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Frame Body / Iframe */}
                <div className="flex-1 relative bg-slate-100 dark:bg-[#090D16]">
                  <iframe
                    src={activeFrameResource.url}
                    title={activeFrameResource.title}
                    className="w-full h-full border-0 bg-white dark:bg-slate-900"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Internal Document Detail Modal */}
        <AnimatePresence>
          {selectedInternal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-xs p-0 sm:p-4"
              onClick={() => setSelectedInternal(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="internal-modal-title"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-[#111827] w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedInternal.categoryLabel} · {selectedInternal.details?.updatedAt}
                    </p>
                    <h3
                      id="internal-modal-title"
                      className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900 dark:text-white"
                    >
                      {selectedInternal.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedInternal(null)}
                    aria-label="Tutup detail"
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedInternal.details?.summary}
                </p>

                {selectedInternal.details?.highlights && (
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Poin Utama
                    </p>
                    <ul className="space-y-2">
                      {selectedInternal.details.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5"
                        >
                          <span className="text-xs font-mono text-slate-400 mt-0.5 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedInternal(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function PWAInstallHeaderBtn() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(() => {
    if (typeof window !== 'undefined' && window.__deferredPWAPrompt) {
      return window.__deferredPWAPrompt as BeforeInstallPromptEvent;
    }
    return null;
  });
  const [isInstalled, setIsInstalled] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({
    isIOS: false,
    isAndroid: false,
    isInAppBrowser: false,
  });
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    const isIOSDevice =
      /iphone|ipad|ipod/.test(ua) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    const isAndroidDevice = /android/.test(ua);
    const isInApp = /whatsapp|instagram|fbav|fban|line|tiktok|micromessenger|\bwv\b/.test(ua);

    setDeviceInfo({
      isIOS: isIOSDevice,
      isAndroid: isAndroidDevice,
      isInAppBrowser: isInApp,
    });

    if (window.__deferredPWAPrompt) {
      setDeferredPrompt(window.__deferredPWAPrompt as BeforeInstallPromptEvent);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      window.__deferredPWAPrompt = e;
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      window.__deferredPWAPrompt = null;
      setShowGuideModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setDeferredPrompt(null);
          window.__deferredPWAPrompt = null;
        }
        return;
      } catch {
        // Fallback to manual instructions if prompt throws
      }
    }
    setShowGuideModal(true);
  };

  const modalContent =
    showGuideModal && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
            onClick={() => setShowGuideModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="pwa-guide-title"
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#111827] rounded-t-2xl sm:rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-[#0B4F3C] dark:text-emerald-400 shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <h3
                    id="pwa-guide-title"
                    className="text-base font-semibold text-slate-900 dark:text-white"
                  >
                    Install Aplikasi di HP
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  aria-label="Tutup panduan install"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {deviceInfo.isInAppBrowser ? (
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
                  <p>
                    Tautan sedang dibuka di browser dalam aplikasi (seperti WhatsApp/Instagram) yang belum mendukung tombol instalasi langsung.
                  </p>
                  <p>
                    1. Ketuk menu <strong>⋮</strong> atau ikon <strong>Buka di Browser</strong>.
                    <br />
                    2. Pilih <strong>Buka di Chrome</strong> (Android) atau <strong>Safari</strong> (iPhone).
                    <br />
                    3. Ketuk tombol <strong>Install</strong> di bagian atas halaman.
                  </p>
                </div>
              ) : deviceInfo.isIOS ? (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  1. Pastikan halaman dibuka melalui browser <strong>Safari</strong>.
                  <br />
                  2. Ketuk tombol <strong>Share</strong> (ikon kotak panah ke atas) di bawah layar.
                  <br />
                  3. Pilih <strong>Add to Home Screen</strong> (Tambahkan ke Layar Utama), lalu ketuk <strong>Add</strong>.
                </p>
              ) : deviceInfo.isAndroid ? (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  1. Pastikan menggunakan browser <strong>Google Chrome</strong> atau <strong>Edge</strong>.
                  <br />
                  2. Ketuk menu <strong>⋮</strong> di pojok kanan atas browser.
                  <br />
                  3. Pilih <strong>Tambahkan ke layar utama</strong> atau <strong>Install aplikasi</strong>.
                </p>
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  1. Buka menu browser (<strong>⋮</strong>) di pojok kanan atas atau klik ikon instalasi di sebelah kanan bilah alamat.
                  <br />
                  2. Pilih <strong>Install Bogota Academic Center</strong>.
                </p>
              )}

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full py-2.5 rounded-xl bg-[#0B4F3C] hover:bg-[#093e2f] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-xs font-semibold text-white transition-colors"
              >
                Mengerti
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        aria-label="Install Aplikasi Bogota Academic Center"
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#0B4F3C] hover:bg-[#093e2f] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-xs font-medium text-white shadow-xs whitespace-nowrap shrink-0 transition-colors"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install</span>
      </button>
      {modalContent}
    </>
  );
}

interface VisitorStatsData {
  onlineCount: number;
  todayVisits: number;
  totalVisits: number;
  updatedAt?: string;
}

function getOrCreateStorageId(storage: Storage, key: string, prefix: string): string {
  try {
    const existing = storage.getItem(key);
    if (existing && /^[a-zA-Z0-9_-]{4,64}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`
        : `${prefix}_${Math.random().toString(36).slice(2, 14)}${Date.now().toString(36)}`;
    storage.setItem(key, generated);
    return generated;
  } catch {
    return `${prefix}_${Math.random().toString(36).slice(2, 14)}`;
  }
}

function RealtimeVisitorStats() {
  const [stats, setStats] = useState<VisitorStatsData>({
    onlineCount: 1,
    todayVisits: 1,
    totalVisits: 1,
  });
  const [isConnected, setIsConnected] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenDetails(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDetails(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    const visitorId = getOrCreateStorageId(window.localStorage, 'bogota_visitor_id', 'vis');
    const tabId = getOrCreateStorageId(window.sessionStorage, 'bogota_tab_id', 'tab');

    let isMounted = true;
    let eventSource: EventSource | null = null;

    fetch('/api/visitors/stats', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: VisitorStatsData | null) => {
        if (isMounted && data && typeof data.onlineCount === 'number') {
          setStats(data);
        }
      })
      .catch(() => {
        // Initial fetch fallback handled by SSE
      });

    const streamUrl = `/api/visitors/stream?visitorId=${encodeURIComponent(
      visitorId
    )}&tabId=${encodeURIComponent(tabId)}`;
    eventSource = new EventSource(streamUrl);

    eventSource.addEventListener('stats', (event) => {
      if (!isMounted) return;
      try {
        const parsed = JSON.parse((event as MessageEvent).data) as VisitorStatsData;
        if (typeof parsed.onlineCount === 'number') {
          setStats(parsed);
          setIsConnected(true);
        }
      } catch {
        // Ignore malformed SSE payload
      }
    });

    eventSource.onopen = () => {
      if (isMounted) setIsConnected(true);
    };

    eventSource.onerror = () => {
      if (isMounted) setIsConnected(false);
    };

    const handleLeave = () => {
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(
            '/api/visitors/leave',
            new Blob([JSON.stringify({ tabId })], { type: 'text/plain' })
          );
        }
      } catch {
        // Ignore beacon errors
      }
    };

    window.addEventListener('pagehide', handleLeave);

    return () => {
      isMounted = false;
      window.removeEventListener('pagehide', handleLeave);
      eventSource?.close();
      handleLeave();
    };
  }, []);

  const formatNumber = (value: number) => new Intl.NumberFormat('id-ID').format(value);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpenDetails((prev) => !prev)}
        aria-expanded={openDetails}
        aria-label={`Statistik pengunjung: ${stats.onlineCount} online, ${stats.totalVisits} total kunjungan`}
        title="Statistik Pengunjung Realtime"
        className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 transition-colors tabular-nums"
      >
        <span className="relative flex h-2 w-2 shrink-0">
          {isConnected && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          )}
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${
              isConnected ? 'bg-emerald-500' : 'bg-slate-400'
            }`}
          />
        </span>
        <Eye className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 hidden sm:block shrink-0" />
        <span className="font-semibold text-slate-900 dark:text-white">
          {formatNumber(stats.onlineCount)}
        </span>
        <span className="hidden sm:inline text-slate-500 dark:text-slate-400">online</span>
        <span className="hidden md:inline text-slate-300 dark:text-slate-600">·</span>
        <span className="hidden md:inline text-slate-600 dark:text-slate-300">
          {formatNumber(stats.totalVisits)} kunjungan
        </span>
      </button>

      {openDetails && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-4 z-50 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#0B4F3C] dark:text-emerald-400" />
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                Statistik Pengunjung
              </span>
            </div>
            <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                }`}
              />
              {isConnected ? 'Realtime' : 'Menghubungkan'}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Sedang Online</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {formatNumber(stats.onlineCount)} pengunjung
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Kunjungan Hari Ini</span>
              <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                {formatNumber(stats.todayVisits)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Total Kunjungan</span>
              <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                {formatNumber(stats.totalVisits)}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 dark:text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
            Diperbarui otomatis secara langsung untuk semua pengunjung portal.
          </p>
        </div>
      )}
    </div>
  );
}

