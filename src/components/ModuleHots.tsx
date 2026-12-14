import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { HOTS_CASES } from '../data/learningContent';
import { ModuleId } from '../types';
import Mascot from './Mascot';
import QuadraticGraph from './QuadraticGraph';

interface ModuleHotsProps {
  solvedIds: string[];
  hotsScore: number;
  onSolveSubQuestion: (subId: string, isCorrect: boolean) => void;
  onNavigate: (module: ModuleId) => void;
}

export default function ModuleHots({
  solvedIds,
  hotsScore,
  onSolveSubQuestion,
  onNavigate,
}: ModuleHotsProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [hintOpenMap, setHintOpenMap] = useState<Record<string, boolean>>({});
  const [gardenX, setGardenX] = useState<number>(10);

  const activeCase = HOTS_CASES[caseIdx];

  const handleSelect = (subId: string, optionIdx: number, correctIdx: number) => {
    setSelectedMap((prev) => ({ ...prev, [subId]: optionIdx }));
    onSolveSubQuestion(subId, optionIdx === correctIdx);
  };

  const gardenWidthParallel = Math.max(0, 40 - 2 * gardenX);
  const gardenArea = gardenX * gardenWidthParallel;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-indigo-700 mb-1">
            Modul 05 · Studi Kasus & Soal HOTS
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Pemodelan Kontekstual & Penalaran Tinggi
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/95 border border-indigo-200 px-4 py-2 text-sm font-bold text-slate-800 font-mono tabular-nums shadow-xs">
            Skor HOTS: <span className="text-indigo-700">{hotsScore}</span> / 60
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white/95 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Case Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {HOTS_CASES.map((item, idx) => {
          const solvedCount = item.questions.filter((q) => solvedIds.includes(q.id)).length;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCaseIdx(idx)}
              className={`text-left min-h-[48px] px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                caseIdx === idx
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-500 border-indigo-600 text-white shadow-[0_3px_0_0_rgba(67,56,202,0.75)]'
                  : 'bg-white/95 border-indigo-200 text-slate-900 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1 opacity-90">
                <span>Kasus 0{idx + 1}</span>
                <span>
                  {solvedCount}/{item.questions.length} selesai
                </span>
              </div>
              <p className="font-display text-sm font-bold">{item.title}</p>
            </button>
          );
        })}
      </div>

      {/* Case Workspace (12-col Desktop / Stacked Mobile) */}
      <motion.div
        key={activeCase.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Contextual Illustration + Dynamic Model Graph */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white/95 backdrop-blur-xs border border-indigo-200/80 rounded-2xl overflow-hidden shadow-xs">
            {activeCase.image ? (
              <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                <img
                  src={activeCase.image}
                  alt={activeCase.imageAlt || activeCase.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block"
                />
              </div>
            ) : (
              /* Interactive SVG area diagram for Case 3: Taman Baca */
              <div className="p-5 bg-slate-50 border-b border-slate-200 space-y-4">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-indigo-700">
                    Simulasi Denah Taman Baca
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    x = {gardenX} m · Luas = {gardenArea} m²
                  </span>
                </div>

                <svg
                  viewBox="0 0 440 200"
                  className="w-full h-auto bg-white rounded-xl border border-slate-200"
                >
                  <rect x="20" y="16" width="400" height="22" rx="4" fill="#334155" />
                  <text
                    x="220"
                    y="31"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                  >
                    DINDING AULA SEKOLAH (TANPA PAGAR)
                  </text>
                  {(() => {
                    const rectW = Math.max(24, (gardenWidthParallel / 40) * 340);
                    const rectH = Math.max(12, (gardenX / 20) * 125);
                    const startX = 220 - rectW / 2;
                    return (
                      <g>
                        <rect
                          x={startX}
                          y={38}
                          width={rectW}
                          height={rectH}
                          fill="#DCFCE7"
                          stroke="#16A34A"
                          strokeWidth="3"
                          strokeDasharray="6 3"
                        />
                        <text
                          x={220}
                          y={38 + rectH / 2 + 4}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="700"
                          fill="#166534"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          Luas = {gardenArea} m²
                        </text>
                        <text
                          x={220}
                          y={38 + rectH + 18}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#1E293B"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          Panjang sejajar dinding = 40 − 2x = {gardenWidthParallel} m
                        </text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>Geser panjang sisi tegak lurus dinding (x):</span>
                    <span className="font-mono font-bold text-indigo-700">{gardenX} m</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={19}
                    step={1}
                    value={gardenX}
                    onChange={(e) => setGardenX(parseInt(e.target.value, 10))}
                    className="w-full kuadra-slider"
                  />
                </div>
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                {activeCase.title}
              </h2>
              <p className="font-mono text-xs sm:text-sm font-semibold text-indigo-700">
                {activeCase.formulaLabel}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeCase.context}
              </p>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
            <p className="text-xs font-semibold text-slate-700">
              Grafik Model Matematika Kasus {caseIdx + 1}
            </p>
            <QuadraticGraph
              a={activeCase.a}
              b={activeCase.b}
              c={activeCase.c}
              xDomain={activeCase.xDomain}
              yDomain={activeCase.yDomain}
              xUnit={activeCase.xUnit}
              yUnit={activeCase.yUnit}
              highlightPoint={
                activeCase.id === 'hots-garden'
                  ? { x: gardenX, y: gardenArea, label: `L(${gardenX}) = ${gardenArea}` }
                  : activeCase.id === 'hots-basket'
                    ? { x: 6, y: 3.05, label: 'Ring (6; 3,05)' }
                    : { x: 8, y: 0.4, label: 'Tepi Kolam (8; 0,4)' }
              }
              compact
            />
          </div>
        </div>

        {/* Right: Analytical HOTS Questions */}
        <div className="lg:col-span-6 space-y-4">
          {activeCase.questions.map((subQ, qIdx) => {
            const chosen = selectedMap[subQ.id];
            const alreadySolved = solvedIds.includes(subQ.id);
            const isAnswered = chosen !== undefined || alreadySolved;
            const effectiveChosen =
              chosen !== undefined ? chosen : alreadySolved ? subQ.correctIndex : undefined;
            const isCorrect = effectiveChosen === subQ.correctIndex;
            const hintOpen = !!hintOpenMap[subQ.id];

            return (
              <div
                key={subQ.id}
                className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center">
                      {qIdx + 1}
                    </span>
                    <span className="text-xs font-semibold text-indigo-700">
                      Pertanyaan Analisis HOTS · 10 Poin
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setHintOpenMap((prev) => ({ ...prev, [subQ.id]: !prev[subQ.id] }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{hintOpen ? 'Tutup Petunjuk' : 'Buka Petunjuk'}</span>
                  </button>
                </div>

                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                  {subQ.prompt}
                </p>

                {hintOpen && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900 leading-relaxed">
                    <span className="font-bold">Petunjuk: </span>
                    {subQ.hint}
                  </div>
                )}

                <div className="space-y-2.5">
                  {subQ.options.map((opt, oIdx) => {
                    const isSelected = effectiveChosen === oIdx;
                    const isOptionCorrect = oIdx === subQ.correctIndex;

                    let style =
                      'bg-slate-50/70 border-slate-200 text-slate-800 hover:border-indigo-400';
                    if (isAnswered) {
                      if (isOptionCorrect) {
                        style = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                      } else if (isSelected && !isOptionCorrect) {
                        style = 'bg-rose-50 border-rose-400 text-rose-950';
                      } else {
                        style = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelect(subQ.id, oIdx, subQ.correctIndex)}
                        className={`w-full min-h-[46px] text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${style} ${
                          !isAnswered ? 'cursor-pointer' : 'cursor-default'
                        }`}
                      >
                        <span className="leading-relaxed">{opt}</span>
                        {isAnswered && isOptionCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isOptionCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <p className="font-bold mb-1 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-indigo-600" />
                      <span>Pembahasan:</span>
                    </p>
                    <p>{subQ.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}

          <Mascot
            mood={solvedIds.length >= 4 ? 'celebrate' : 'thinking'}
            size="sm"
            message="Tip Piko: Arahkan kursor atau sentuh grafik di sebelah kiri untuk membaca tinggi atau luas pada setiap nilai x!"
          />
        </div>
      </motion.div>

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('latihan')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya: Latihan Soal</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('refleksi')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-500 hover:from-cyan-700 hover:to-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(14,116,144,0.75)] cursor-pointer active:translate-y-0.5"
        >
          <span>Lanjut: Refleksi Pembelajaran</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
