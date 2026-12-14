import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookCheck, ChevronDown, ChevronUp, GitBranch, Layers } from 'lucide-react';
import { CONCEPT_MAP_NODES, WORKED_EXAMPLES } from '../data/learningContent';
import { ModuleId } from '../types';
import QuadraticGraph from './QuadraticGraph';

interface ModuleUraianMateriProps {
  onNavigate: (module: ModuleId) => void;
}

type MaterialTab = 'peta' | 'ringkasan' | 'contoh';

const NODE_COLORS = {
  blue: 'border-blue-300 bg-blue-50 text-blue-900',
  emerald: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  amber: 'border-amber-300 bg-amber-50 text-amber-900',
  rose: 'border-rose-300 bg-rose-50 text-rose-900',
  cyan: 'border-cyan-300 bg-cyan-50 text-cyan-900',
  indigo: 'border-indigo-300 bg-indigo-50 text-indigo-900',
};

export default function ModuleUraianMateri({ onNavigate }: ModuleUraianMateriProps) {
  const [activeTab, setActiveTab] = useState<MaterialTab>('peta');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(CONCEPT_MAP_NODES[0].id);
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const [revealedSteps, setRevealedSteps] = useState<number>(1);
  const [demoA, setDemoA] = useState<number>(1);
  const [demoD, setDemoD] = useState<'positif' | 'nol' | 'negatif'>('positif');

  const selectedNode =
    CONCEPT_MAP_NODES.find((n) => n.id === selectedNodeId) || CONCEPT_MAP_NODES[0];
  const currentExample = WORKED_EXAMPLES[activeExampleIdx];

  const demoGraphParams =
    demoD === 'positif'
      ? { a: demoA, b: 0, c: -4 * Math.sign(demoA) }
      : demoD === 'nol'
        ? { a: demoA, b: 0, c: 0 }
        : { a: demoA, b: 0, c: 3 * Math.sign(demoA) };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 mb-1">Modul 02 · Uraian Materi</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Peta Konsep, Ringkasan & Contoh Soal
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu</span>
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-white/90 border border-emerald-200/80 rounded-2xl shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab('peta')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'peta'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-xs'
              : 'text-slate-600 hover:text-emerald-800 hover:bg-emerald-50/70'
          }`}
        >
          <GitBranch className="w-4 h-4 shrink-0" />
          <span>Peta Konsep Interaktif</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ringkasan')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'ringkasan'
              ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-xs'
              : 'text-slate-600 hover:text-blue-800 hover:bg-blue-50/70'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>Ringkasan Materi</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('contoh')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'contoh'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs'
              : 'text-slate-600 hover:text-amber-800 hover:bg-amber-50/70'
          }`}
        >
          <BookCheck className="w-4 h-4 shrink-0" />
          <span>Contoh Soal Bertahap</span>
        </button>
      </div>

      {/* Tab 1: Peta Konsep Interaktif */}
      {activeTab === 'peta' && (
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 backdrop-blur-xs border border-emerald-200/80 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs"
        >
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Alur Peta Konsep Fungsi Kuadrat
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Klik salah satu simpul konsep untuk melihat rumus inti serta keterkaitannya dengan bagian lain.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Node Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CONCEPT_MAP_NODES.map((node, index) => {
                const isSelected = node.id === selectedNode.id;
                const isConnected = selectedNode.connections.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                      isSelected
                        ? `${NODE_COLORS[node.color]} ring-2 ring-blue-600/30 shadow-xs`
                        : isConnected
                          ? 'bg-amber-50/70 border-amber-300 text-slate-900'
                          : 'bg-slate-50/80 border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-1">
                      <span>Simpul 0{index + 1}</span>
                      {isSelected && <span className="font-sans font-bold text-blue-700">Aktif</span>}
                      {!isSelected && isConnected && (
                        <span className="font-sans font-bold text-amber-700">Terhubung</span>
                      )}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                      {node.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-600 mt-1.5 truncate">
                      {node.formula}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Node Detail Card */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-blue-700 mb-1">Detail Simpul Terpilih</p>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {selectedNode.title}
                </h3>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 font-mono text-sm font-semibold text-slate-900">
                {selectedNode.formula}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{selectedNode.summary}</p>

              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-500 mb-2">Terhubung langsung ke:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.connections.map((connId) => {
                    const target = CONCEPT_MAP_NODES.find((c) => c.id === connId);
                    if (!target) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => setSelectedNodeId(connId)}
                        className="min-h-[38px] rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 cursor-pointer"
                      >
                        {target.title} →
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Tab 2: Ringkasan Materi + Mini Visual Explorer */}
      {activeTab === 'ringkasan' && (
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-xs border border-blue-200/80 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                Ringkasan Rumus & Sifat Utama
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Bentuk umum fungsi kuadrat adalah{' '}
                <span className="font-mono font-semibold text-slate-900">
                  f(x) = ax² + bx + c
                </span>{' '}
                dengan syarat <span className="font-mono font-semibold">a ≠ 0</span>.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                  1. Pengaruh Koefisien a, b, dan c
                </h3>
                <p>
                  <span className="font-mono font-bold text-blue-700">a &gt; 0</span> → parabola
                  terbuka ke atas (memiliki nilai minimum);{' '}
                  <span className="font-mono font-bold text-rose-700">a &lt; 0</span> → parabola
                  terbuka ke bawah (memiliki nilai maksimum).
                </p>
                <p>
                  <span className="font-mono font-bold text-emerald-700">c</span> menentukan
                  titik potong grafik dengan sumbu Y di koordinat{' '}
                  <span className="font-mono font-semibold">(0, c)</span>.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                  2. Sumbu Simetri & Titik Puncak (Titik Balik)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs sm:text-sm">
                  <div className="bg-white border border-slate-200 rounded-xl p-3">
                    <span className="text-xs text-slate-500 block font-sans">Sumbu Simetri</span>
                    <span className="font-bold text-slate-900">xp = −b / (2a)</span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-3">
                    <span className="text-xs text-slate-500 block font-sans">Nilai Ekstrem</span>
                    <span className="font-bold text-slate-900">yp = f(xp) = −D / (4a)</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                  3. Diskriminan (D = b² − 4ac)
                </h3>
                <p>
                  <span className="font-mono font-bold text-emerald-700">D &gt; 0</span>: memotong
                  sumbu X di 2 titik ·{' '}
                  <span className="font-mono font-bold text-amber-700">D = 0</span>: menyinggung
                  sumbu X di 1 titik ·{' '}
                  <span className="font-mono font-bold text-rose-700">D &lt; 0</span>: tidak
                  memotong sumbu X.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                  4. Menyusun Fungsi Kuadrat
                </h3>
                <p>
                  Diketahui titik puncak (xp, yp):{' '}
                  <span className="font-mono font-semibold text-slate-900">
                    f(x) = a(x − xp)² + yp
                  </span>
                </p>
                <p>
                  Diketahui titik potong sumbu X (x₁, 0) dan (x₂, 0):{' '}
                  <span className="font-mono font-semibold text-slate-900">
                    f(x) = a(x − x₁)(x − x₂)
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Quick Visual Proof */}
          <div className="lg:col-span-5 bg-white/95 backdrop-blur-xs border border-emerald-200/80 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Bukti Visual Cepat: Arah a & Diskriminan D
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Klik tombol di bawah untuk melihat pengaruh tanda a dan D secara langsung.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setDemoA(1)}
                className={`min-h-[40px] text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  demoA > 0
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                a = 1 (Terbuka Atas)
              </button>
              <button
                type="button"
                onClick={() => setDemoA(-1)}
                className={`min-h-[40px] text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  demoA < 0
                    ? 'bg-gradient-to-r from-rose-600 to-pink-500 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                a = −1 (Terbuka Bawah)
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-xl">
              {(['positif', 'nol', 'negatif'] as const).map((cond) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setDemoD(cond)}
                  className={`min-h-[40px] text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    demoD === cond
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cond === 'positif' ? 'D > 0' : cond === 'nol' ? 'D = 0' : 'D < 0'}
                </button>
              ))}
            </div>

            <QuadraticGraph
              a={demoGraphParams.a}
              b={demoGraphParams.b}
              c={demoGraphParams.c}
              xDomain={[-6, 6]}
              yDomain={[-6, 6]}
              compact
            />
          </div>
        </motion.section>
      )}

      {/* Tab 3: Contoh Soal Bertahap */}
      {activeTab === 'contoh' && (
        <motion.section
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 backdrop-blur-xs border border-amber-200/80 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs"
        >
          <div className="flex flex-wrap gap-2">
            {WORKED_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setActiveExampleIdx(idx);
                  setRevealedSteps(1);
                }}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeExampleIdx === idx
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-[0_2px_0_0_rgba(180,83,9,0.75)]'
                    : 'bg-white border border-amber-200 text-amber-800 hover:bg-amber-50'
                }`}
              >
                Contoh {idx + 1}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 sm:p-5">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {currentExample.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-800 mt-2 leading-relaxed font-medium">
                  {currentExample.problem}
                </p>
              </div>

              <QuadraticGraph
                a={currentExample.graph.a}
                b={currentExample.graph.b}
                c={currentExample.graph.c}
                xDomain={[-5, 7]}
                yDomain={[-6, 10]}
                compact
              />
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="space-y-3">
                {currentExample.steps.slice(0, revealedSteps).map((step, i) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-xs font-mono font-semibold text-blue-700">
                      Langkah {i + 1}: {step.label}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 mt-1.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {revealedSteps < currentExample.steps.length ? (
                  <button
                    type="button"
                    onClick={() => setRevealedSteps((s) => s + 1)}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(30,58,138,0.75)] cursor-pointer active:translate-y-0.5"
                  >
                    <ChevronDown className="w-4 h-4" />
                    <span>Tampilkan Langkah Berikutnya</span>
                  </button>
                ) : (
                  <div className="w-full rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm text-emerald-900 leading-relaxed">
                    <span className="font-bold">Kesimpulan: </span>
                    {currentExample.conclusion}
                  </div>
                )}

                {revealedSteps > 1 && (
                  <button
                    type="button"
                    onClick={() => setRevealedSteps(1)}
                    className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                    <span>Ringkas Langkah</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('pendahuluan')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya: Pendahuluan</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('simulasi')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(180,83,9,0.75)] cursor-pointer active:translate-y-0.5"
        >
          <span>Lanjut: Simulasi Grafik</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
