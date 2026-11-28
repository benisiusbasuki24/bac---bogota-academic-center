/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  Copy,
  Download,
  FileText,
  Globe,
  HeartHandshake,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Users,
  X,
  UploadCloud,
} from 'lucide-react';

type CategoryType = 'utama' | 'kurikulum' | 'kepegawaian' | 'layanan';

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  domainLabel: string;
  category: CategoryType;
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

interface AnnouncementItem {
  id: number;
  date: string;
  category: string;
  title: string;
  content: string;
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'website-bogota',
    title: 'Website Bogota',
    description:
      'Situs web resmi SD BOPKRI Gondolayu untuk informasi publik, profil institusi, berita kegiatan, dan pengumuman umum.',
    url: 'https://sdbopkrigondolayu.sch.id',
    domainLabel: 'sdbopkrigondolayu.sch.id',
    category: 'utama',
    categoryLabel: 'Portal Resmi',
    iconKey: 'Globe',
    tintClass:
      'bg-sky-50 text-sky-700 border-sky-200/70 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
    isExternal: true,
  },
  {
    id: 'sibogo',
    title: 'Sistem Informasi Bogota',
    description:
      'Pusat data akademik terpadu untuk pengelolaan data siswa, penilaian, rapor, dan administrasi sekolah.',
    url: 'https://sibogo.vercel.app',
    domainLabel: 'sibogo.vercel.app',
    category: 'utama',
    categoryLabel: 'Sistem Akademik',
    iconKey: 'LayoutGrid',
    tintClass:
      'bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60',
    isExternal: true,
  },
  {
    id: 'prebogo',
    title: 'Presensi Guru & Pegawai',
    description:
      'Layanan pencatatan kehadiran harian, pengajuan izin atau cuti, serta rekapitulasi presensi guru dan staf.',
    url: 'https://prebogo.vercel.app',
    domainLabel: 'prebogo.vercel.app',
    category: 'utama',
    categoryLabel: 'Kepegawaian',
    iconKey: 'Users',
    tintClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    isExternal: true,
  },
  {
    id: 'rkt-gen',
    title: 'RKT - RKS Gen',
    description:
      'Perangkat penyusunan Rencana Kerja Tahunan (RKT) dan Rencana Kegiatan Sekolah (RKS) secara terstruktur.',
    url: 'https://rkt-generator.vercel.app',
    domainLabel: 'rkt-generator.vercel.app',
    category: 'utama',
    categoryLabel: 'Perencanaan',
    iconKey: 'FileText',
    tintClass:
      'bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60',
    isExternal: true,
  },
  {
    id: 'soalator',
    title: 'Soal Generator',
    description:
      'Asisten penyusunan kisi-kisi, bank soal, dan instrumen evaluasi pembelajaran sesuai standar kurikulum.',
    url: 'https://soalator.vercel.app',
    domainLabel: 'soalator.vercel.app',
    category: 'utama',
    categoryLabel: 'Evaluasi Belajar',
    iconKey: 'Sparkles',
    tintClass:
      'bg-amber-50 text-amber-700 border-amber-200/70 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    isExternal: true,
  },
  {
    id: 'kainpel',
    title: 'Kainpel',
    description:
      'Pemantauan Penerapan Nilai-Nilai Kebopkrian SD BOPKRI Gondolayu kolaborasi harian antara orang tua dan guru kelas.',
    url: 'https://kainpel.vercel.app',
    domainLabel: 'kainpel.vercel.app',
    category: 'utama',
    categoryLabel: 'Karakter & Kolaborasi',
    iconKey: 'HeartHandshake',
    tintClass:
      'bg-rose-50 text-rose-700 border-rose-200/70 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60',
    isExternal: true,
  },
  {
    id: 'arsipbogo',
    title: 'Unggah Dokumen',
    description:
      'Platform terpadu bagi guru, Kepala Sekolah, dan Tata Usaha untuk mengelola perangkat ajar, laporan, dan dokumen resmi sekolah secara real-time.',
    url: 'https://arsipbogo.vercel.app/',
    domainLabel: 'arsipbogo.vercel.app',
    category: 'utama',
    categoryLabel: 'Arsip & Dokumen',
    iconKey: 'UploadCloud',
    tintClass:
      'bg-violet-50 text-violet-700 border-violet-200/70 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60',
    isExternal: true,
  },
  {
    id: 'kurikulum-merdeka',
    title: 'Pusat Kurikulum & Modul Ajar',
    description:
      'Referensi Capaian Pembelajaran (CP), Alur Tujuan Pembelajaran (ATP), dan perangkat ajar lintas fase.',
    url: '#kurikulum',
    domainLabel: 'Arsip Internal',
    category: 'kurikulum',
    categoryLabel: 'Kurikulum',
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
    id: 'kalender-pendidikan',
    title: 'Kalender Akademik 2026/2027',
    description:
      'Jadwal resmi hari efektif belajar, penilaian tengah dan akhir semester, serta agenda kegiatan sekolah.',
    url: '#kalender',
    domainLabel: 'Agenda Resmi',
    category: 'layanan',
    categoryLabel: 'Kalender',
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
  {
    id: 'ekinerja',
    title: 'Panduan E-Kinerja & SKP',
    description:
      'Pedoman pengisian Sasaran Kinerja Pegawai (SKP), bukti dukung, dan evaluasi kinerja berkala.',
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
];

const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 1,
    date: '28 Nov 2026',
    category: 'Pembaruan Portal',
    title: 'Integrasi Kainpel untuk Pemantauan Nilai Kebopkrian',
    content:
      'Aplikasi Kainpel (kainpel.vercel.app) kini tersedia untuk mendukung kolaborasi harian antara orang tua dan guru kelas dalam memantau penerapan nilai-nilai Kebopkrian.',
  },
  {
    id: 2,
    date: '18 Nov 2026',
    category: 'Sistem Informasi',
    title: 'Sinkronisasi Pelaporan Rapor di Sibogo',
    content:
      'Sistem Informasi Bogota (sibogo.vercel.app) telah siap digunakan untuk input nilai dan persiapan cetak rapor semester ganjil.',
  },
  {
    id: 3,
    date: '15 Nov 2026',
    category: 'Perangkat Guru',
    title: 'Optimalisasi Soal Generator untuk Asesmen Akhir',
    content:
      'Bapak/Ibu guru dapat memanfaatkan Soal Generator (soalator.vercel.app) untuk menyusun kisi-kisi dan naskah soal evaluasi secara lebih efisien.',
  },
];

type NavSection = 'all' | 'utama' | 'internal' | 'bookmarks' | 'announcements';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState<NavSection>('all');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bogota_bookmarks_v2');
      return saved
        ? JSON.parse(saved)
        : ['website-bogota', 'sibogo', 'prebogo', 'rkt-gen', 'soalator', 'kainpel', 'arsipbogo'];
    } catch {
      return ['website-bogota', 'sibogo', 'prebogo', 'rkt-gen', 'soalator', 'kainpel', 'arsipbogo'];
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem('bogota_theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedInternal, setSelectedInternal] = useState<ResourceItem | null>(null);
  const [activeFrameResource, setActiveFrameResource] = useState<ResourceItem | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem('bogota_bookmarks_v2', JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setSelectedInternal(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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

  const handleNavigateSection = (section: NavSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const matchesSearch = (res: ResourceItem) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      res.title.toLowerCase().includes(q) ||
      res.description.toLowerCase().includes(q) ||
      res.domainLabel.toLowerCase().includes(q) ||
      res.categoryLabel.toLowerCase().includes(q)
    );
  };

  const filteredResources = RESOURCES.filter((res) => {
    if (!matchesSearch(res)) return false;
    if (activeSection === 'utama') return res.isExternal;
    if (activeSection === 'internal') return !res.isExternal;
    if (activeSection === 'bookmarks') return bookmarks.includes(res.id);
    return true;
  });

  const externalResources = filteredResources.filter((r) => r.isExternal);
  const internalResources = filteredResources.filter((r) => !r.isExternal);

  const quickLaunchIds = ['arsipbogo', 'kainpel', 'prebogo', 'sibogo'];
  const quickLaunchItems = quickLaunchIds
    .map((id) => RESOURCES.find((r) => r.id === id))
    .filter(Boolean) as ResourceItem[];

  const renderIcon = (key: string) => {
    const cls = 'w-5 h-5';
    switch (key) {
      case 'Globe':
        return <Globe className={cls} />;
      case 'LayoutGrid':
        return <LayoutGrid className={cls} />;
      case 'Users':
        return <Users className={cls} />;
      case 'FileText':
        return <FileText className={cls} />;
      case 'Sparkles':
        return <Sparkles className={cls} />;
      case 'HeartHandshake':
        return <HeartHandshake className={cls} />;
      case 'BookOpen':
        return <BookOpen className={cls} />;
      case 'Calendar':
        return <Calendar className={cls} />;
      case 'ShieldCheck':
        return <ShieldCheck className={cls} />;
      case 'UploadCloud':
        return <UploadCloud className={cls} />;
      default:
        return <Globe className={cls} />;
    }
  };

  const renderCard = (res: ResourceItem) => {
    const isBookmarked = bookmarks.includes(res.id);
    const isCopied = copiedId === res.id;

    const cardContent = (
      <div className="flex flex-col justify-between h-full gap-5">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${res.tintClass}`}
            >
              {renderIcon(res.iconKey)}
            </div>

            <div className="flex items-center gap-0.5">
              {res.isExternal && (
                <button
                  type="button"
                  onClick={(e) => handleCopyUrl(res, e)}
                  aria-label={`Salin tautan ${res.title}`}
                  title={isCopied ? 'Tautan tersalin' : 'Salin tautan'}
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={(e) => toggleBookmark(res.id, e)}
                aria-label={
                  isBookmarked
                    ? `Hapus ${res.title} dari favorit`
                    : `Simpan ${res.title} ke favorit`
                }
                title={isBookmarked ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isBookmarked
                      ? 'fill-blue-700 text-blue-700 dark:fill-blue-400 dark:text-blue-400'
                      : ''
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {res.categoryLabel}
            </p>
            <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
              {res.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {res.description}
            </p>
          </div>
        </div>

        <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {res.domainLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 whitespace-nowrap shrink-0 transition-colors">
            <span>{res.isExternal ? 'Buka' : 'Lihat'}</span>
            {res.isExternal ? (
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            )}
          </span>
        </div>
      </div>
    );

    const cardClassName =
      'group block text-left w-full bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200/90 dark:border-slate-800/90 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400';

    const handleCardClick = () => {
      if (res.isExternal) {
        setActiveFrameResource(res);
      } else {
        setSelectedInternal(res);
      }
    };

    return (
      <button
        key={res.id}
        type="button"
        onClick={handleCardClick}
        className={cardClassName}
      >
        {cardContent}
      </button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F8FA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 pb-20 md:pb-0 transition-colors duration-150">
        {/* Top Bar (3-Zone Contract) */}
        <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#F7F8FA]/85 dark:bg-[#090D16]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-8">
            {/* Zone 1: Brand */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateSection('all');
              }}
              className="font-[family-name:var(--font-display)] text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              Bogota Academic Center
            </a>

            {/* Zone 2: Desktop Navigation Links */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400"
            >
              <button
                type="button"
                onClick={() => handleNavigateSection('all')}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeSection === 'all'
                    ? 'text-slate-900 dark:text-white border-blue-700 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('utama')}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeSection === 'utama'
                    ? 'text-slate-900 dark:text-white border-blue-700 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Layanan Utama
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('internal')}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeSection === 'internal'
                    ? 'text-slate-900 dark:text-white border-blue-700 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Dokumen
              </button>
              <button
                type="button"
                onClick={() => handleNavigateSection('announcements')}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeSection === 'announcements'
                    ? 'text-slate-900 dark:text-white border-blue-700 dark:border-blue-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Pengumuman
              </button>
            </nav>

            {/* Zone 3: Primary Action & Utility */}
            <div className="flex items-center gap-2 shrink-0">
              <PWAInstallHeaderBtn />

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/80 transition-colors"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() =>
                  handleNavigateSection(activeSection === 'bookmarks' ? 'all' : 'bookmarks')
                }
                className={`hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeSection === 'bookmarks'
                    ? 'bg-blue-700 text-white dark:bg-blue-500 dark:text-slate-950'
                    : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                Favorit ({bookmarks.length})
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Slide-Down Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden fixed inset-x-0 top-14 z-30 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-lg px-4 py-3 space-y-1"
            >
              {(
                [
                  { key: 'all', label: 'Semua Layanan & Dokumen' },
                  { key: 'utama', label: 'Layanan Utama & Tautan' },
                  { key: 'internal', label: 'Dokumen Internal' },
                  { key: 'bookmarks', label: `Favorit Tersimpan (${bookmarks.length})` },
                  { key: 'announcements', label: 'Pengumuman Resmi' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigateSection(item.key)}
                  className={`w-full min-h-[44px] px-3.5 rounded-xl text-left text-sm font-medium flex items-center justify-between transition-colors ${
                    activeSection === item.key
                      ? 'bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.key && (
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      Aktif
                    </span>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main
          id="top"
          className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10"
        >
          {/* Modern Architectural Hero & Quick Access */}
          <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-10 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.10),transparent_55%)]"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Hero Left */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wider uppercase text-slate-500 dark:text-slate-400">
                    SD BOPKRI Gondolayu · Portal Terpadu 2026/2027
                  </p>
                  <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.15] [text-wrap:balance]">
                    Bogota Academic Center
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                    Akses terpusat untuk sistem informasi akademik, presensi guru dan pegawai, perencanaan sekolah, evaluasi belajar, serta kolaborasi Kebopkrian.
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative max-w-lg">
                  <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari aplikasi, tautan, atau dokumen..."
                    aria-label="Cari sumber daya"
                    className="w-full min-h-[46px] pl-11 pr-14 py-2.5 rounded-xl bg-[#F7F8FA] dark:bg-[#090D16] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 dark:focus:border-blue-400 transition-colors"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Bersihkan pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <kbd className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 text-[11px] font-mono text-slate-400 border border-slate-200 dark:border-slate-700 rounded-md absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      /
                    </kbd>
                  )}
                </div>
              </div>

              {/* Hero Right: Quick Access List (Single Elevation, Hairline Rows) */}
              <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Akses Cepat
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                    {quickLaunchItems.length} tautan pilihan
                  </span>
                </div>

                {quickLaunchItems.length > 0 ? (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {quickLaunchItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveFrameResource(item)}
                        className="group py-2.5 flex items-center justify-between gap-3 text-sm text-left w-full hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate transition-colors">
                            {item.title}
                          </p>
                          <p className="font-mono text-[11px] text-slate-400 dark:text-slate-500 truncate">
                            {item.domainLabel}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
                    Simpan tautan favorit untuk menampilkannya di daftar akses cepat.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Filter Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900/90 rounded-xl overflow-x-auto scrollbar-none border border-slate-200/60 dark:border-slate-800/80">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'utama', label: 'Layanan Utama' },
                  { id: 'internal', label: 'Dokumen' },
                  { id: 'bookmarks', label: 'Favorit' },
                  { id: 'announcements', label: 'Pengumuman' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                    activeSection === tab.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeSection !== 'announcements' && (
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Menampilkan {filteredResources.length} sumber daya
              </p>
            )}
          </div>

          {/* Announcements Focused View or Directory View */}
          {activeSection === 'announcements' ? (
            <section className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900 dark:text-white">
                  Pengumuman & Informasi Akademik
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {ANNOUNCEMENTS.length} pembaruan
                </span>
              </div>

              <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800/90">
                {ANNOUNCEMENTS.map((item) => (
                  <article key={item.id} className="p-6 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-blue-700 dark:text-blue-400">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time className="tabular-nums">{item.date}</time>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                      {item.content}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <div className="space-y-10">
              {/* Empty State */}
              {filteredResources.length === 0 ? (
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800/90 p-12 text-center space-y-3">
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    Tidak ada tautan yang cocok
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    {activeSection === 'bookmarks'
                      ? 'Anda belum menyimpan tautan ke daftar favorit. Ketuk ikon marka pada kartu layanan untuk menyimpannya.'
                      : 'Coba ubah kata kunci pencarian atau pilih kategori lain.'}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveSection('all');
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-medium hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                    >
                      Tampilkan Semua Layanan
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* External Links / Main Apps */}
                  {externalResources.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-900 dark:text-white">
                          Aplikasi & Tautan Utama
                        </h2>
                        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {externalResources.length} layanan
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {externalResources.map((res) => renderCard(res))}
                      </div>
                    </section>
                  )}

                  {/* Internal Documents & Guides */}
                  {internalResources.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-900 dark:text-white">
                          Dokumen & Referensi Internal
                        </h2>
                        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {internalResources.length} referensi
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {internalResources.map((res) => renderCard(res))}
                      </div>
                    </section>
                  )}
                </>
              )}

              {/* Compact Editorial Announcements Preview */}
              {activeSection === 'all' && !searchQuery && (
                <section className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-900 dark:text-white">
                      Informasi Terbaru
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleNavigateSection('announcements')}
                      className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      Lihat semua
                    </button>
                  </div>

                  <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800/90">
                    {ANNOUNCEMENTS.slice(0, 2).map((item) => (
                      <div
                        key={item.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                      >
                        <div className="space-y-1">
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                            {item.content}
                          </p>
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                          {item.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>

        {/* Clean Institutional Footer */}
        <footer className="mt-auto border-t border-slate-200/80 dark:border-slate-800/80 py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              Bogota Academic Center · SD BOPKRI Gondolayu
            </p>
            <p>© {new Date().getFullYear()} Portal Layanan Internal & Sumber Daya Pendidikan</p>
          </div>
        </footer>

        {/* Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Navigasi Mobile"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 items-center"
        >
          <button
            type="button"
            onClick={() => handleNavigateSection('all')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeSection === 'all'
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Beranda</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateSection('utama')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeSection === 'utama'
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Utama</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateSection('bookmarks')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeSection === 'bookmarks'
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Favorit</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateSection('announcements')}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              activeSection === 'announcements'
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Info</span>
          </button>
        </nav>

        {/* Internal Resource Detail Modal */}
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
                      className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5"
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
      </div>
    </MotionConfig>
  );
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function PWAInstallHeaderBtn() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const isIOSDevice = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
    setIsIOS(isIOSDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  if (deferredPrompt) {
    return (
      <button
        type="button"
        onClick={async () => {
          if (!deferredPrompt) return;
          await deferredPrompt.prompt();
          const { outcome } = await deferredPrompt.userChoice;
          if (outcome === 'accepted') {
            setIsInstalled(true);
            setDeferredPrompt(null);
          }
        }}
        className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        Install
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSModal(true)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 transition-colors"
        >
          <Smartphone className="w-3.5 h-3.5" />
          Install iOS
        </button>

        {showIOSModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setShowIOSModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#111827] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl border border-slate-200 dark:border-slate-800"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Install di iPhone / iPad
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                1. Ketuk tombol <strong>Share</strong> di Safari.
                <br />
                2. Pilih <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
