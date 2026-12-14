import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Target } from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../data/learningContent';
import { ModuleId } from '../types';
import Mascot from './Mascot';

interface ModulePendahuluanProps {
  onNavigate: (module: ModuleId) => void;
}

export default function ModulePendahuluan({ onNavigate }: ModulePendahuluanProps) {
  const [showOverlay, setShowOverlay] = useState(true);
  const [warmupAnswer, setWarmupAnswer] = useState<number | null>(null);
  const [checkedObjectives, setCheckedObjectives] = useState<string[]>(['TP 1']);

  const toggleObjective = (code: string) => {
    setCheckedObjectives((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700 mb-1">Modul 01 · Pendahuluan</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Tujuan Pembelajaran & Apersepsi
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/90 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 shadow-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu</span>
        </button>
      </div>

      {/* Section 1: Tujuan Pembelajaran */}
      <section className="bg-white/95 backdrop-blur-xs border border-blue-200/80 rounded-2xl p-5 sm:p-7 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                Tujuan Pembelajaran
              </h2>
              <p className="text-xs text-slate-500">
                Klik setiap tujuan berikut untuk menandai target belajarmu hari ini
              </p>
            </div>
          </div>
          <span className="text-xs font-mono tabular-nums font-bold text-blue-700">
            {checkedObjectives.length}/{LEARNING_OBJECTIVES.length} ditandai
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {LEARNING_OBJECTIVES.map((obj) => {
            const checked = checkedObjectives.includes(obj.code);
            return (
              <button
                key={obj.code}
                type="button"
                onClick={() => toggleObjective(obj.code)}
                className={`text-left rounded-xl border p-4 transition-all cursor-pointer flex items-start gap-3 ${
                  checked
                    ? 'bg-gradient-to-br from-blue-50 to-sky-50 border-blue-300 shadow-xs'
                    : 'bg-slate-50/70 border-slate-200 hover:border-blue-300'
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                    checked ? 'text-blue-600' : 'text-slate-300'
                  }`}
                />
                <div>
                  <p className="text-xs font-mono font-semibold text-blue-700">{obj.code}</p>
                  <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                    {obj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                    {obj.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Apersepsi Kontekstual Interaktif */}
      <section className="bg-white/95 backdrop-blur-xs border border-sky-200/80 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Apersepsi: Mengamati Parabola di Dunia Nyata
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Lengkungan rangka jembatan modern membentuk kurva simetris yang merupakan model visual fungsi kuadrat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowOverlay((v) => !v)}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold text-white transition-all cursor-pointer active:translate-y-0.5 whitespace-nowrap ${
              showOverlay
                ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 shadow-[0_3px_0_0_rgba(55,48,163,0.75)]'
                : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 shadow-[0_3px_0_0_rgba(4,120,87,0.75)]'
            }`}
          >
            {showOverlay ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showOverlay ? 'Sembunyikan Model Kurva' : 'Tampilkan Model Kurva'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Bridge Photo + Animated Parabolic SVG Overlay */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video">
            <img
              src="/src/assets/images/apersepsi_bridge_parabola_1797252406868.jpg"
              alt="Jembatan lengkung berbentuk kurva parabola di atas sungai"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover block"
            />
            {showOverlay && (
              <motion.svg
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                viewBox="0 0 800 450"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <rect width="800" height="450" fill="rgba(15,23,42,0.18)" />
                <line
                  x1="400"
                  y1="40"
                  x2="400"
                  y2="380"
                  stroke="#FDE047"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                />
                <motion.path
                  d="M 102 330 Q 400 -100 698 330"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
                <circle cx="400" cy="115" r="10" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="3" />
                <rect x="415" y="92" width="215" height="38" rx="8" fill="#0F172A" opacity="0.88" />
                <text
                  x="427"
                  y="116"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Titik Puncak (a &lt; 0)
                </text>
              </motion.svg>
            )}
          </div>

          {/* Interactive Warm-Up Prompt */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5">
              <h3 className="font-display text-base font-bold text-slate-900">
                Pertanyaan Pemantik
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Perhatikan rangka jembatan tersebut. Rangka melengkung terbuka ke bawah dengan
                titik puncak tepat di tengah bentang jembatan. Jika dimodelkan dengan{' '}
                <span className="font-mono font-semibold text-slate-900">
                  f(x) = ax² + bx + c
                </span>
                , bagaimana tanda koefisien <span className="font-mono font-semibold">a</span>?
              </p>

              <div className="space-y-2.5">
                {[
                  'a > 0 (positif), karena titik tengahnya berada di atas',
                  'a < 0 (negatif), karena kurva parabola terbuka ke bawah',
                  'a = 0, karena jembatan berdiri tegak',
                ].map((opt, i) => {
                  const selected = warmupAnswer === i;
                  const isCorrect = i === 1;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setWarmupAnswer(i)}
                      className={`w-full min-h-[44px] text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                        selected
                          ? isCorrect
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold'
                            : 'bg-rose-50 border-rose-300 text-rose-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <Mascot
              mood={warmupAnswer === 1 ? 'celebrate' : warmupAnswer !== null ? 'thinking' : 'welcome'}
              size="sm"
              message={
                warmupAnswer === 1
                  ? 'Tepat sekali! Kurva terbuka ke bawah selalu memiliki koefisien a < 0 dan titik puncaknya bernilai maksimum.'
                  : warmupAnswer !== null
                    ? 'Coba amati arah lengkungannya lagi! Karena lengkungannya menghadap ke bawah seperti huruf U terbalik, nilai a pasti negatif (a < 0).'
                    : 'Aktifkan overlay kurva untuk melihat bagaimana garis sumbu simetri membagi jembatan tepat dua bagian sama besar!'
              }
            />
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('uraian')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(4,120,87,0.75)] cursor-pointer active:translate-y-0.5"
        >
          <span>Lanjut: Uraian Materi</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
