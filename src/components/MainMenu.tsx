import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FileCheck2,
  FlaskConical,
  HeartHandshake,
  Info,
  Lightbulb,
  PenLine,
  SlidersHorizontal,
} from 'lucide-react';
import { AppProgress, ModuleId, StudentProfile } from '../types';
import Mascot, { MascotMood } from './Mascot';

interface MainMenuProps {
  profile: StudentProfile;
  progress: AppProgress;
  totalScore: number;
  onNavigate: (module: ModuleId) => void;
  onEditProfile: () => void;
}

interface MenuCardConfig {
  id: ModuleId;
  order: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Compass;
  topStrip: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  hoverRing: string;
  btnClass: string;
}

const MENU_CARDS: MenuCardConfig[] = [
  {
    id: 'pendahuluan',
    order: '01',
    title: 'Pendahuluan',
    subtitle: 'Tujuan & Apersepsi',
    description:
      'Kenali tujuan pembelajaran serta temukan bentuk parabola pada jembatan dan fenomena nyata.',
    icon: Compass,
    topStrip: 'from-blue-500 to-sky-400',
    accentBg: 'bg-gradient-to-br from-blue-600 to-sky-500',
    accentText: 'text-blue-700',
    accentBorder: 'border-blue-200',
    hoverRing: 'hover:border-blue-400',
    btnClass:
      'bg-gradient-to-r from-blue-600 to-sky-500 group-hover:from-blue-700 group-hover:to-sky-600 shadow-[0_3px_0_0_rgba(29,78,216,0.75)]',
  },
  {
    id: 'uraian',
    order: '02',
    title: 'Uraian Materi',
    subtitle: 'Peta Konsep, Ringkasan & Contoh',
    description:
      'Pelajari alur peta konsep, rumus bentuk umum, diskriminan, titik puncak, dan contoh soal bertahap.',
    icon: BookOpen,
    topStrip: 'from-emerald-500 to-teal-400',
    accentBg: 'bg-gradient-to-br from-emerald-600 to-teal-500',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
    hoverRing: 'hover:border-emerald-400',
    btnClass:
      'bg-gradient-to-r from-emerald-600 to-teal-500 group-hover:from-emerald-700 group-hover:to-teal-600 shadow-[0_3px_0_0_rgba(4,120,87,0.75)]',
  },
  {
    id: 'simulasi',
    order: '03',
    title: 'Pendalaman Materi',
    subtitle: 'Laboratorium Grafik Dinamis',
    description:
      'Geser parameter a, b, dan c secara langsung serta taklukkan tantangan mencocokkan kurva parabola.',
    icon: SlidersHorizontal,
    topStrip: 'from-amber-500 to-orange-400',
    accentBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
    hoverRing: 'hover:border-amber-400',
    btnClass:
      'bg-gradient-to-r from-amber-500 to-orange-500 group-hover:from-amber-600 group-hover:to-orange-600 shadow-[0_3px_0_0_rgba(180,83,9,0.75)]',
  },
  {
    id: 'latihan',
    order: '04',
    title: 'Latihan Soal',
    subtitle: 'Kuis 10 Soal & Skor Instan',
    description:
      'Uji pemahamanmu melalui 10 soal interaktif bervariasi lengkap dengan pembahasan grafik dan skor.',
    icon: FileCheck2,
    topStrip: 'from-rose-500 to-pink-500',
    accentBg: 'bg-gradient-to-br from-rose-600 to-pink-500',
    accentText: 'text-rose-700',
    accentBorder: 'border-rose-200',
    hoverRing: 'hover:border-rose-400',
    btnClass:
      'bg-gradient-to-r from-rose-600 to-pink-500 group-hover:from-rose-700 group-hover:to-pink-600 shadow-[0_3px_0_0_rgba(190,18,60,0.75)]',
  },
  {
    id: 'hots',
    order: '05',
    title: 'Studi Kasus & HOTS',
    subtitle: 'Pemodelan Masalah Kontekstual',
    description:
      'Pecahkan 3 studi kasus penalaran tingkat tinggi: air mancur, tembakan basket, dan taman baca.',
    icon: Lightbulb,
    topStrip: 'from-indigo-500 to-violet-500',
    accentBg: 'bg-gradient-to-br from-indigo-600 to-violet-500',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
    hoverRing: 'hover:border-indigo-400',
    btnClass:
      'bg-gradient-to-r from-indigo-600 to-violet-500 group-hover:from-indigo-700 group-hover:to-violet-600 shadow-[0_3px_0_0_rgba(67,56,202,0.75)]',
  },
  {
    id: 'refleksi',
    order: '06',
    title: 'Refleksi Pembelajaran',
    subtitle: 'Evaluasi Diri & Rangkuman',
    description:
      'Catat pengalaman belajarmu, ukur penguasaan tiap submateri, dan cetak ringkasan capaian.',
    icon: HeartHandshake,
    topStrip: 'from-cyan-500 to-teal-400',
    accentBg: 'bg-gradient-to-br from-cyan-600 to-sky-500',
    accentText: 'text-cyan-700',
    accentBorder: 'border-cyan-200',
    hoverRing: 'hover:border-cyan-400',
    btnClass:
      'bg-gradient-to-r from-cyan-600 to-sky-500 group-hover:from-cyan-700 group-hover:to-sky-600 shadow-[0_3px_0_0_rgba(14,116,144,0.75)]',
  },
  {
    id: 'penutup',
    order: '07',
    title: 'Penutup',
    subtitle: 'Referensi & Identitas Pengembang',
    description:
      'Lihat daftar pustaka resmi Matematika SMA Kelas X serta profil pengembang media pembelajaran.',
    icon: Info,
    topStrip: 'from-violet-600 to-fuchsia-500',
    accentBg: 'bg-gradient-to-br from-violet-600 to-fuchsia-500',
    accentText: 'text-violet-700',
    accentBorder: 'border-violet-200',
    hoverRing: 'hover:border-violet-400',
    btnClass:
      'bg-gradient-to-r from-violet-600 to-fuchsia-500 group-hover:from-violet-700 group-hover:to-fuchsia-600 shadow-[0_3px_0_0_rgba(109,40,217,0.75)]',
  },
];

export default function MainMenu({
  profile,
  progress,
  totalScore,
  onNavigate,
  onEditProfile,
}: MainMenuProps) {
  const coreModules: ModuleId[] = [
    'pendahuluan',
    'uraian',
    'simulasi',
    'latihan',
    'hots',
    'refleksi',
    'penutup',
  ];
  const visitedCoreCount = coreModules.filter((id) =>
    progress.visitedModules.includes(id)
  ).length;
  const completionPct = Math.round((visitedCoreCount / coreModules.length) * 100);

  let mascotMood: MascotMood = 'happy';
  let mascotText = `Selamat datang, ${profile.name}! Pilih salah satu modul warna-warni di bawah untuk mulai mengeksplorasi fungsi kuadrat.`;

  if (totalScore >= 120) {
    mascotMood = 'celebrate';
    mascotText = `Luar biasa, ${profile.name}! Skor kamu sudah mencapai ${totalScore} poin. Teruskan ke Refleksi jika semua tantangan sudah selesai!`;
  } else if (progress.quizCompleted) {
    mascotMood = 'happy';
    mascotText = `Bagus sekali, ${profile.name}! Kuis sudah kamu selesaikan dengan skor ${progress.quizScore}. Yuk coba Studi Kasus HOTS untuk menambah poin!`;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Welcome Banner with Moving Mascot */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-white/95 backdrop-blur-xs border border-blue-200/80 rounded-2xl p-5 sm:p-8 relative overflow-hidden shadow-sm"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 via-rose-500 to-amber-500"
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
              <span className="text-blue-700 font-semibold">Menu Utama</span>
              <span aria-hidden="true">·</span>
              <span>SMAN 1 Balai Riam</span>
              <span aria-hidden="true">·</span>
              <span>
                {profile.kelas} ({profile.jenjang})
              </span>
              <button
                type="button"
                onClick={onEditProfile}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 border border-blue-200 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer ml-1"
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>Ubah Profil</span>
              </button>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Halo, {profile.name}! Siap Menjelajahi Fungsi Kuadrat?
            </h1>
          </div>

          <div className="lg:max-w-md w-full">
            <Mascot mood={mascotMood} size="sm" message={mascotText} />
          </div>
        </div>

        {/* 4-column Progress & Score Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-slate-100">
          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200/80 p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-blue-700">
              <span>Total Skor</span>
              <Award className="w-4 h-4" />
            </div>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {totalScore} <span className="text-xs font-normal text-slate-500">poin</span>
            </p>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200/80 p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-rose-700">
              <span>Skor Latihan Soal</span>
              <FileCheck2 className="w-4 h-4" />
            </div>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {progress.quizScore} <span className="text-xs font-normal text-slate-500">/ 100</span>
            </p>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-200/80 p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-700">
              <span>Skor Studi Kasus HOTS</span>
              <FlaskConical className="w-4 h-4" />
            </div>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {progress.hotsScore} <span className="text-xs font-normal text-slate-500">/ 60</span>
            </p>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/80 p-3.5 sm:p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-700">
              <span>Jelajah Modul</span>
              <Compass className="w-4 h-4" />
            </div>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {completionPct}%{' '}
              <span className="text-xs font-normal text-slate-500">
                ({visitedCoreCount}/7)
              </span>
            </p>
          </div>
        </div>
      </motion.section>

      {/* Colorful Module Cards Grid */}
      <section aria-label="Daftar Modul Pembelajaran">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Pilih Alur Belajar Kamu
          </h2>
          <span className="text-xs sm:text-sm text-slate-600 font-medium">
            Disarankan mengikuti urutan 01 hingga 07
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MENU_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isVisited = progress.visitedModules.includes(card.id);
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className={`group text-left bg-white/95 backdrop-blur-xs border ${card.accentBorder} ${card.hoverRing} rounded-2xl p-6 transition-all shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between relative overflow-hidden`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${card.topStrip}`}
                />

                <div>
                  <div className="flex items-start justify-between gap-4 mb-4 pt-1">
                    <div
                      className={`w-12 h-12 rounded-xl ${card.accentBg} text-white flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-xs`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-right text-xs font-medium text-slate-500">
                      <span className="font-mono tabular-nums font-semibold text-slate-700">
                        Modul {card.order}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className={isVisited ? 'text-emerald-700 font-semibold' : ''}>
                        {isVisited ? 'Sudah dibuka' : 'Belum dibuka'}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className={`text-xs font-semibold mt-0.5 ${card.accentText}`}>
                    {card.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-3">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <span
                    className={`w-full min-h-[44px] inline-flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-all group-active:translate-y-0.5 ${card.btnClass}`}
                  >
                    <span>Buka Modul {card.order}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
