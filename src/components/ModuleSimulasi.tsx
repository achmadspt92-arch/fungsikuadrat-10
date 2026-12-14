import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { ModuleId } from '../types';
import QuadraticGraph from './QuadraticGraph';
import Mascot from './Mascot';

interface ModuleSimulasiProps {
  solvedChallenges: string[];
  onSolveChallenge: (challengeId: string) => void;
  onNavigate: (module: ModuleId) => void;
}

interface CurveChallenge {
  id: string;
  title: string;
  clue: string;
  target: { a: number; b: number; c: number };
}

const CHALLENGES: CurveChallenge[] = [
  {
    id: 'ch-1',
    title: 'Tantangan 1: Geser Vertikal',
    clue: 'Bentuk parabola dengan a = 1, b = 0, dan memotong sumbu Y di (0, −4).',
    target: { a: 1, b: 0, c: -4 },
  },
  {
    id: 'ch-2',
    title: 'Tantangan 2: Terbuka ke Bawah',
    clue: 'Parabola terbuka ke bawah (a = −1), sumbu simetri x = 2, memotong sumbu Y di (0, 0).',
    target: { a: -1, b: 4, c: 0 },
  },
  {
    id: 'ch-3',
    title: 'Tantangan 3: Puncak di (2, 1)',
    clue: 'Gunakan a = 0,5, atur b agar sumbu simetri di x = 2, dan c = 3.',
    target: { a: 0.5, b: -2, c: 3 },
  },
  {
    id: 'ch-4',
    title: 'Tantangan 4: Menyinggung Sumbu X',
    clue: 'Kurva terbuka ke bawah (a = −1) dan menyinggung sumbu X tepat di titik (−2, 0).',
    target: { a: -1, b: -4, c: -4 },
  },
];

function formatTerm(coeff: number, variable: string, isFirst = false): string {
  if (Math.abs(coeff) < 1e-6) return '';
  const sign = coeff < 0 ? (isFirst ? '−' : ' − ') : isFirst ? '' : ' + ';
  const absVal = Math.abs(coeff);
  const numStr =
    absVal === 1 && variable !== ''
      ? ''
      : Number.isInteger(absVal)
        ? String(absVal)
        : absVal.toFixed(1).replace('.', ',');
  return `${sign}${numStr}${variable}`;
}

export default function ModuleSimulasi({
  solvedChallenges,
  onSolveChallenge,
  onNavigate,
}: ModuleSimulasiProps) {
  const [mode, setMode] = useState<'explore' | 'challenge'>('explore');
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(-2);
  const [c, setC] = useState<number>(-3);
  const [challengeIdx, setChallengeIdx] = useState<number>(0);

  const currentChallenge = CHALLENGES[challengeIdx];
  const isQuadratic = Math.abs(a) > 1e-6;
  const discriminant = b * b - 4 * a * c;
  const xp = isQuadratic ? -b / (2 * a) : 0;
  const yp = isQuadratic ? a * xp * xp + b * xp + c : c;

  const isTargetMatched =
    mode === 'challenge' &&
    Math.abs(a - currentChallenge.target.a) < 0.05 &&
    Math.abs(b - currentChallenge.target.b) < 0.05 &&
    Math.abs(c - currentChallenge.target.c) < 0.05;

  useEffect(() => {
    if (isTargetMatched && !solvedChallenges.includes(currentChallenge.id)) {
      onSolveChallenge(currentChallenge.id);
    }
  }, [isTargetMatched, solvedChallenges, currentChallenge.id, onSolveChallenge]);

  const equationString = (() => {
    const t1 = formatTerm(a, 'x²', true);
    const t2 = formatTerm(b, 'x', t1 === '');
    const t3 = formatTerm(c, '', t1 === '' && t2 === '');
    return `${t1}${t2}${t3}` || '0';
  })();

  const handleReset = () => {
    setA(1);
    setB(0);
    setC(0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-700 mb-1">
            Modul 03 · Pendalaman Materi
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Laboratorium Grafik Dinamis
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex p-1 bg-white/90 border border-amber-200 rounded-xl shadow-xs">
            <button
              type="button"
              onClick={() => setMode('explore')}
              className={`min-h-[40px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                mode === 'explore'
                  ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Eksplorasi Bebas
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('challenge');
                setA(1);
                setB(0);
                setC(0);
              }}
              className={`min-h-[40px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                mode === 'challenge'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode Tantangan ({solvedChallenges.length}/{CHALLENGES.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white/95 px-4 py-2 text-sm font-semibold text-amber-800 hover:bg-amber-50 shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Challenge Banner if active */}
      {mode === 'challenge' && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs ${
            isTargetMatched
              ? 'bg-emerald-50 border-emerald-300'
              : 'bg-amber-50/90 border-amber-200'
          }`}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <Trophy className="w-4 h-4" />
                <span>{currentChallenge.title}</span>
              </span>
              {isTargetMatched && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Cocok Sempurna (+10 poin)
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-800">{currentChallenge.clue}</p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {CHALLENGES.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChallengeIdx(idx)}
                className={`w-9 h-9 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  idx === challengeIdx
                    ? 'bg-slate-900 text-white'
                    : solvedChallenges.includes(ch.id)
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-amber-400'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Two-Zone Sandbox (Responsive 12-Col Desktop / Stacked Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Dynamic Graph & Live Properties */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white/95 backdrop-blur-xs border border-amber-200/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs text-slate-500">Persamaan Aktif</span>
                <p className="font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
                  f(x) = {equationString}
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <QuadraticGraph
              a={a}
              b={b}
              c={c}
              targetCurve={
                mode === 'challenge'
                  ? { ...currentChallenge.target, label: 'Kurva Target' }
                  : undefined
              }
              xDomain={[-8, 8]}
              yDomain={[-8, 8]}
            />
          </div>

          {/* Real-time Properties Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/95 border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <p className="text-xs text-slate-500">Arah Parabola</p>
              <p className="text-sm font-bold text-slate-900 mt-1">
                {!isQuadratic ? 'Garis Lurus' : a > 0 ? 'Terbuka Atas' : 'Terbuka Bawah'}
              </p>
            </div>
            <div className="bg-white/95 border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <p className="text-xs text-slate-500">Diskriminan (D)</p>
              <p className="font-mono tabular-nums text-sm font-bold text-slate-900 mt-1">
                {discriminant.toFixed(2).replace(/\.?0+$/, '')}
              </p>
            </div>
            <div className="bg-white/95 border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <p className="text-xs text-slate-500">Sumbu Simetri</p>
              <p className="font-mono tabular-nums text-sm font-bold text-blue-700 mt-1">
                {isQuadratic ? `x = ${xp.toFixed(2).replace(/\.?0+$/, '')}` : '—'}
              </p>
            </div>
            <div className="bg-white/95 border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <p className="text-xs text-slate-500">Titik Puncak</p>
              <p className="font-mono tabular-nums text-sm font-bold text-rose-700 mt-1">
                {isQuadratic
                  ? `(${xp.toFixed(2).replace(/\.?0+$/, '')}, ${yp.toFixed(2).replace(/\.?0+$/, '')})`
                  : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Parameter Sliders & Mascot Observation */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Kendali Parameter a, b, c
            </h2>

            {/* Slider a */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor="slider-a" className="font-semibold text-slate-800">
                  Koefisien a <span className="text-slate-500 font-normal">(arah & kelengkungan)</span>
                </label>
                <span className="font-mono tabular-nums font-bold text-blue-700">
                  a = {a.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-a"
                type="range"
                min={-3}
                max={3}
                step={0.5}
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-full kuadra-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>−3</span>
                <span>0 (linear)</span>
                <span>+3</span>
              </div>
            </div>

            {/* Slider b */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor="slider-b" className="font-semibold text-slate-800">
                  Koefisien b <span className="text-slate-500 font-normal">(geser simetri)</span>
                </label>
                <span className="font-mono tabular-nums font-bold text-indigo-700">
                  b = {b.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-b"
                type="range"
                min={-6}
                max={6}
                step={0.5}
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
                className="w-full kuadra-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>−6</span>
                <span>0</span>
                <span>+6</span>
              </div>
            </div>

            {/* Slider c */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor="slider-c" className="font-semibold text-slate-800">
                  Konstanta c <span className="text-slate-500 font-normal">(potong sumbu Y)</span>
                </label>
                <span className="font-mono tabular-nums font-bold text-emerald-700">
                  c = {c.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-c"
                type="range"
                min={-6}
                max={6}
                step={0.5}
                value={c}
                onChange={(e) => setC(parseFloat(e.target.value))}
                className="w-full kuadra-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>−6</span>
                <span>0</span>
                <span>+6</span>
              </div>
            </div>

            {mode === 'explore' && (
              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <p className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Coba Preset Kurva Menarik:</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'x² − 4', va: 1, vb: 0, vc: -4 },
                    { label: '−x² + 4x', va: -1, vb: 4, vc: 0 },
                    { label: 'x² − 4x + 4', va: 1, vb: -4, vc: 4 },
                    { label: 'x² + 2', va: 1, vb: 0, vc: 2 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setA(preset.va);
                        setB(preset.vb);
                        setC(preset.vc);
                      }}
                      className="min-h-[40px] text-left rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50/60 cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Mascot
            mood={!isQuadratic ? 'alert' : isTargetMatched ? 'celebrate' : 'thinking'}
            size="sm"
            message={
              !isQuadratic
                ? 'Perhatian! Saat a = 0, suku x² hilang sehingga grafiknya berubah menjadi garis lurus, bukan fungsi kuadrat.'
                : isTargetMatched
                  ? 'Hebat! Kurva kamu cocok sempurna dengan garis target oranye!'
                  : `Saat ini parabola ${a > 0 ? 'terbuka ke atas' : 'terbuka ke bawah'} dan memotong sumbu Y di (0, ${c}).`
            }
          />
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('uraian')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya: Uraian Materi</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('latihan')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 hover:from-rose-700 hover:to-pink-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(190,18,60,0.75)] cursor-pointer active:translate-y-0.5"
        >
          <span>Lanjut: Latihan Soal</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
