import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, GraduationCap, Sparkles, UserCheck } from 'lucide-react';
import { Jenjang, StudentProfile } from '../types';
import Mascot, { MascotMood } from './Mascot';

interface CoverPageProps {
  profile: StudentProfile;
  onSaveAndStart: (profile: StudentProfile) => void;
}

const JENJANG_OPTIONS: Jenjang[] = ['SMA', 'MA', 'SMK'];

export default function CoverPage({ profile, onSaveAndStart }: CoverPageProps) {
  const [name, setName] = useState(profile.name);
  const [kelas, setKelas] = useState(profile.kelas);
  const [jenjang, setJenjang] = useState<Jenjang>(profile.jenjang || 'SMA');
  const [errorMsg, setErrorMsg] = useState('');
  const [mood, setMood] = useState<MascotMood>('welcome');

  const isReady = name.trim().length > 0 && kelas.trim().length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !kelas.trim()) {
      setMood('alert');
      setErrorMsg(
        'Masukkan nama lengkap dan kelas kamu terlebih dahulu agar aplikasi belajar dapat dimulai.'
      );
      return;
    }
    setErrorMsg('');
    setMood('celebrate');
    onSaveAndStart({
      name: name.trim(),
      kelas: kelas.trim(),
      jenjang,
    });
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Hero Identity, School Crest & Animated Mascot Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-7 bg-white/95 backdrop-blur-xs border border-blue-200/80 rounded-2xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-sm"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 via-emerald-500 to-amber-500"
          />

          <div className="relative z-10 space-y-6">
            {/* School Emblem + Unboxed Metadata Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-slate-100">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-200 p-1.5 shadow-xs flex items-center justify-center shrink-0">
                <img
                  src="/assets/aistudio/logo_sma_b57dabd8.jpg"
                  alt="Logo SMAN 1 Balai Riam"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <p className="font-display text-base sm:text-lg font-bold text-slate-900">
                  SMAN 1 Balai Riam
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600">
                  <span className="text-blue-700 font-semibold">Mata Pelajaran: Matematika</span>
                  <span aria-hidden="true">·</span>
                  <span>Kelas X</span>
                  <span aria-hidden="true">·</span>
                  <span>Jenjang {jenjang}</span>
                  <span aria-hidden="true">·</span>
                  <span>Kurikulum Merdeka</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                Eksplorasi Interaktif Fungsi Kuadrat
              </h1>
              <p className="text-slate-600 text-sm sm:text-lg leading-relaxed max-w-2xl">
                Pahami kurva parabola secara visual lewat grafik dinamis, simulasi langsung,
                latihan soal berskor, dan studi kasus nyata yang seru.
              </p>
            </div>

            {/* Key Topic Preview Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200/80 rounded-xl p-3">
                <p className="text-xs text-blue-700 font-semibold">Bentuk Umum</p>
                <p className="font-mono text-sm font-bold text-slate-900 mt-1 tabular-nums">
                  ax² + bx + c
                </p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/80 rounded-xl p-3">
                <p className="text-xs text-emerald-700 font-semibold">Grafik Dinamis</p>
                <p className="text-sm font-bold text-slate-900 mt-1">Simulasi Kurva</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80 rounded-xl p-3">
                <p className="text-xs text-amber-700 font-semibold">Evaluasi</p>
                <p className="text-sm font-bold text-slate-900 mt-1">Kuis & HOTS</p>
              </div>
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200/80 rounded-xl p-3">
                <p className="text-xs text-rose-700 font-semibold">Capaian</p>
                <p className="text-sm font-bold text-slate-900 mt-1">Skor Otomatis</p>
              </div>
            </div>
          </div>

          {/* Animated Mascot Greeting */}
          <div className="relative z-10 mt-6 sm:mt-8 pt-6 border-t border-slate-100">
            <Mascot
              mood={mood}
              size="md"
              message={
                errorMsg
                  ? errorMsg
                  : isReady
                    ? `Halo ${name.trim()} dari kelas ${kelas.trim()}! Klik "Mulai Belajar Sekarang" untuk membuka menu utama yang penuh warna.`
                    : 'Hai siswa SMAN 1 Balai Riam! Aku Piko. Yuk isi nama dan kelas kamu terlebih dahulu untuk memulai!'
              }
            />
          </div>
        </motion.section>

        {/* Right Identity Form Card (Gatekeeper) */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="lg:col-span-5 bg-white/95 backdrop-blur-xs border border-indigo-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-sm"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-600 via-violet-500 to-rose-500"
          />

          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Identitas Siswa
                </h2>
                <p className="text-xs text-slate-500">
                  Wajib diisi untuk mengaktifkan menu & sistem skor
                </p>
              </div>
            </div>

            {/* Required Cover Metadata Summary */}
            <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 border border-slate-200 rounded-xl p-4 mb-6 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Sekolah</span>
                <span className="font-semibold text-slate-900">SMAN 1 Balai Riam</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Mata Pelajaran</span>
                <span className="font-semibold text-slate-900">Matematika</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Materi Pokok</span>
                <span className="font-semibold text-slate-900">Fungsi Kuadrat</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Tingkat / Fase</span>
                <span className="font-semibold text-slate-900">Kelas X · Fase E</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Nama Pengguna / Siswa <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg('');
                    setMood('happy');
                  }}
                  placeholder="Contoh: Nadia Putri Pratama"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="student-class"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Kelas <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={kelas}
                    onChange={(e) => {
                      setKelas(e.target.value);
                      if (errorMsg) setErrorMsg('');
                      setMood('happy');
                    }}
                    placeholder="Contoh: X-1 atau X A"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Jenjang Pendidikan
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl min-h-[44px]">
                    {JENJANG_OPTIONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setJenjang(item)}
                        className={`py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                          jenjang === item
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className={`w-full min-h-[48px] mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all cursor-pointer active:translate-y-0.5 ${
                  isReady
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white hover:from-blue-700 hover:via-indigo-700 hover:to-violet-700 shadow-[0_4px_0_0_rgba(30,58,138,0.85)]'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-[0_4px_0_0_rgba(180,83,9,0.75)]'
                }`}
              >
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>Mulai Belajar Sekarang</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </form>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>8 Modul Pembelajaran</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Progres tersimpan otomatis</span>
            </span>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
