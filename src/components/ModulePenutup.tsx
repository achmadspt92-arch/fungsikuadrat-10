import { ArrowLeft, BookMarked, GraduationCap, Home, RotateCcw, UserCheck } from 'lucide-react';
import { ModuleId, StudentProfile } from '../types';
import Mascot from './Mascot';

interface ModulePenutupProps {
  profile: StudentProfile;
  totalScore: number;
  onNavigate: (module: ModuleId) => void;
  onResetAllProgress: () => void;
}

const REFERENCES = [
  {
    authors: 'Susanto, D., Kurniawan, T., Sihombing, S. K., Salim, E., Radjawane, M. M., Salmah, U., & Wardani, A. K.',
    year: '2021',
    title: 'Matematika untuk SMA/SMK Kelas X (Kurikulum Merdeka)',
    publisher: 'Jakarta: Pusat Perbukuan, Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kemendikbudristek RI',
  },
  {
    authors: 'Kemendikbudristek RI',
    year: '2022',
    title: 'Capaian Pembelajaran Mata Pelajaran Matematika Fase E (Kelas X SMA/MA/SMK)',
    publisher: 'Keputusan Kepala BSKAP Nomor 033/H/KR/2022',
  },
  {
    authors: 'Sinaga, B., Sinambela, P. N. J. M., Sitanggang, A. K., Hutapea, T. A., Manulang, S., Sinaga, L. P., & Simanjorang, M.',
    year: '2017',
    title: 'Matematika SMA/MA/SMK/MAK Kelas X (Edisi Revisi)',
    publisher: 'Jakarta: Kementerian Pendidikan dan Kebudayaan RI',
  },
  {
    authors: 'Sullivan, M.',
    year: '2020',
    title: 'Algebra & Trigonometry — Quadratic Functions and Models (11th Edition)',
    publisher: 'Pearson Education',
  },
];

export default function ModulePenutup({
  profile,
  totalScore,
  onNavigate,
  onResetAllProgress,
}: ModulePenutupProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-violet-700 mb-1">Modul 07 · Penutup</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Referensi & Identitas Pengembang
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white/95 px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>
      </div>

      {/* Closing Celebration Card */}
      <section className="bg-white/95 backdrop-blur-xs border border-violet-200/80 rounded-2xl p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold text-emerald-700">Selamat Menyelesaikan Modul!</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Terima Kasih, {profile.name} ({profile.kelas})
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Kamu telah menelusuri seluruh rangkaian pembelajaran Fungsi Kuadrat kelas X dengan
            capaian skor total{' '}
            <span className="font-mono font-bold text-slate-900">{totalScore} poin</span>.
          </p>
        </div>

        <div className="lg:max-w-md w-full">
          <Mascot
            mood="celebrate"
            size="sm"
            message="Sampai jumpa di materi matematika berikutnya! Terus berlatih membaca dan memodelkan grafik parabola."
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Daftar Referensi */}
        <section className="lg:col-span-7 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Daftar Referensi</h2>
              <p className="text-xs text-slate-500">
                Sumber rujukan kurikulum & materi Matematika Kelas X
              </p>
            </div>
          </div>

          <ol className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {REFERENCES.map((ref, idx) => (
              <li
                key={ref.title}
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex gap-3"
              >
                <span className="font-mono text-xs font-bold text-slate-500 shrink-0 mt-0.5">
                  [{idx + 1}]
                </span>
                <p>
                  <span className="font-semibold text-slate-900">{ref.authors}</span> ({ref.year}).{' '}
                  <span className="italic font-semibold text-slate-900">{ref.title}</span>.{' '}
                  {ref.publisher}.
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Identitas Pengembang */}
        <section className="lg:col-span-5 bg-white/95 backdrop-blur-xs border border-blue-200/80 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Identitas Pengembang
              </h2>
              <p className="text-xs text-slate-500">Profil media pembelajaran interaktif</p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-sm">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-display font-bold text-lg shrink-0">
                AS
              </div>
              <div>
                <p className="font-display font-bold text-slate-900">Tim Pengembang KuadraLab</p>
                <p className="text-xs text-slate-600">
                  Pendidik & Pengembang Media Matematika SMA
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1 text-xs sm:text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Sekolah</span>
                <span className="font-semibold text-slate-900 text-right">
                  SMAN 1 Balai Riam
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Kontributor</span>
                <span className="font-semibold text-slate-900 text-right">Achmad S., S.Pd.</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Sasaran</span>
                <span className="font-semibold text-slate-900 text-right">
                  Kelas X SMA / MA / SMK
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Surel</span>
                <span className="font-mono text-xs text-blue-700 text-right truncate">
                  achmadspt92@guru.sma.belajar.id
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-4 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(30,58,138,0.75)] cursor-pointer active:translate-y-0.5"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Menu Utama</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('cover')}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(4,120,87,0.75)] cursor-pointer active:translate-y-0.5"
            >
              <UserCheck className="w-4 h-4" />
              <span>Ubah Identitas Siswa / Sampul</span>
            </button>

            <button
              type="button"
              onClick={onResetAllProgress}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Semua Skor & Progres</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
