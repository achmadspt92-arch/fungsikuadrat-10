import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Printer,
  Save,
  Smile,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { ModuleId, ReflectionData, StudentProfile } from '../types';
import Mascot from './Mascot';

interface ModuleRefleksiProps {
  profile: StudentProfile;
  totalScore: number;
  quizScore: number;
  hotsScore: number;
  reflection: ReflectionData;
  onSaveReflection: (data: ReflectionData) => void;
  onNavigate: (module: ModuleId) => void;
}

const MOOD_OPTIONS: {
  id: ReflectionData['mood'];
  label: string;
  desc: string;
  icon: typeof Smile;
}[] = [
  { id: 'paham', label: 'Sangat Paham', desc: 'Konsep & grafik terasa jelas', icon: Sparkles },
  { id: 'semangat', label: 'Bersemangat', desc: 'Simulasi interaktif seru diikuti', icon: Smile },
  { id: 'penasaran', label: 'Penasaran', desc: 'Ingin eksplorasi soal HOTS lagi', icon: Target },
  { id: 'tertantang', label: 'Tertantang', desc: 'Perlu latihan tambahan di rumus', icon: Zap },
];

export default function ModuleRefleksi({
  profile,
  totalScore,
  quizScore,
  hotsScore,
  reflection,
  onSaveReflection,
  onNavigate,
}: ModuleRefleksiProps) {
  const [form, setForm] = useState<ReflectionData>(reflection);
  const [savedNotice, setSavedNotice] = useState(false);

  const avgConfidence = (
    (form.confidenceGrafik +
      form.confidenceTitikPuncak +
      form.confidenceDiskriminan +
      form.confidenceMenyusun) /
    4
  ).toFixed(1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const updated: ReflectionData = {
      ...form,
      savedAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setForm(updated);
    onSaveReflection(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <p className="text-xs font-semibold text-cyan-700 mb-1">Modul 06 · Refleksi</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Refleksi Proses Pembelajaran
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-cyan-200 bg-white/95 px-4 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-50 shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Ringkasan</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Achievement Summary Strip */}
      <section className="bg-white/95 backdrop-blur-xs border border-cyan-200/80 rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs text-slate-500 font-medium">Ringkasan Capaian Belajar</p>
            <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
              {profile.name} · {profile.kelas} ({profile.jenjang})
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums text-xs sm:text-sm">
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-3.5 py-2.5">
              <span className="text-xs text-blue-700 font-sans block">Skor Total</span>
              <span className="font-bold text-slate-900">{totalScore} poin</span>
            </div>
            <div className="bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
              <span className="text-xs text-rose-700 font-sans block">Latihan Soal</span>
              <span className="font-bold text-slate-900">{quizScore} / 100</span>
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-3.5 py-2.5">
              <span className="text-xs text-indigo-700 font-sans block">Studi Kasus HOTS</span>
              <span className="font-bold text-slate-900">{hotsScore} / 60</span>
            </div>
            <div className="bg-cyan-50 border border-cyan-200 rounded-xl px-3.5 py-2.5">
              <span className="text-xs text-cyan-700 font-sans block">Keyakinan</span>
              <span className="font-bold text-slate-900">{avgConfidence} / 5.0</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <Mascot
            mood={savedNotice ? 'celebrate' : 'happy'}
            size="sm"
            message={`Bagaimana pengalaman belajarmu hari ini, ${profile.name}? Tuliskan refleksi jujurmu di bawah agar pembelajaran selanjutnya makin efektif!`}
          />
        </div>
      </section>

      {/* Reflection Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              1. Bagaimana Perasaanmu Selama Belajar?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {MOOD_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = form.mood === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, mood: opt.id }))}
                    className={`min-h-[60px] text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-cyan-50 border-cyan-400 ring-2 ring-cyan-500/20'
                        : 'bg-slate-50/70 border-slate-200 hover:border-cyan-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-sm text-slate-900">
                      <Icon className={`w-4 h-4 ${active ? 'text-cyan-700' : 'text-slate-500'}`} />
                      <span>{opt.label}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-slate-100">
            <h2 className="font-display text-lg font-bold text-slate-900">
              2. Tingkat Penguasaan Materi (1 = Belum, 5 = Sangat Menguasai)
            </h2>

            {[
              {
                key: 'confidenceGrafik' as const,
                label: 'Menggambar & membaca grafik parabola ax² + bx + c',
              },
              {
                key: 'confidenceTitikPuncak' as const,
                label: 'Menentukan sumbu simetri & titik puncak (xp, yp)',
              },
              {
                key: 'confidenceDiskriminan' as const,
                label: 'Menganalisis diskriminan (D) dan titik potong sumbu X',
              },
              {
                key: 'confidenceMenyusun' as const,
                label: 'Menyusun fungsi kuadrat & menyelesaikan soal HOTS',
              },
            ].map((item) => (
              <div key={item.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-slate-800">{item.label}</span>
                  <span className="font-mono tabular-nums font-bold text-cyan-700">
                    {form[item.key]} / 5
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={form[item.key]}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [item.key]: parseInt(e.target.value, 10) }))
                  }
                  className="w-full kuadra-slider"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between shadow-xs">
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              3. Catatan Refleksi Pribadi
            </h2>

            <div>
              <label
                htmlFor="ref-learned"
                className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
              >
                Hal paling bermakna yang kamu pahami hari ini:
              </label>
              <textarea
                id="ref-learned"
                rows={3}
                value={form.learnedMost}
                onChange={(e) => setForm((f) => ({ ...f, learnedMost: e.target.value }))}
                placeholder="Contoh: Saya baru sadar bahwa nilai a menentukan terbuka ke atas atau bawah, sedangkan c menggeser grafik naik turun..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
              />
            </div>

            <div>
              <label
                htmlFor="ref-diff"
                className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
              >
                Bagian yang masih terasa menantang atau perlu diulang:
              </label>
              <textarea
                id="ref-diff"
                rows={3}
                value={form.difficultPart}
                onChange={(e) => setForm((f) => ({ ...f, difficultPart: e.target.value }))}
                placeholder="Contoh: Menyusun persamaan fungsi kuadrat dari soal cerita taman..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
              />
            </div>

            <div>
              <label
                htmlFor="ref-goal"
                className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5"
              >
                Rencana belajarmu selanjutnya:
              </label>
              <input
                id="ref-goal"
                type="text"
                value={form.nextGoal}
                onChange={(e) => setForm((f) => ({ ...f, nextGoal: e.target.value }))}
                placeholder="Contoh: Mengulang simulasi tantangan ke-4 dan latihan menyusun fungsi"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/20"
              />
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-700 hover:to-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(14,116,144,0.75)] cursor-pointer active:translate-y-0.5 no-print"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Refleksi</span>
              </button>

              {form.savedAt && (
                <span className="text-xs text-slate-500">
                  Terakhir disimpan: {form.savedAt}
                </span>
              )}
            </div>

            {savedNotice && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Refleksi belajar kamu berhasil disimpan!</span>
              </motion.div>
            )}
          </div>
        </div>
      </form>

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
        <button
          type="button"
          onClick={() => onNavigate('hots')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya: Studi Kasus HOTS</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('penutup')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(109,40,217,0.75)] cursor-pointer active:translate-y-0.5"
        >
          <span>Lanjut: Penutup & Referensi</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
