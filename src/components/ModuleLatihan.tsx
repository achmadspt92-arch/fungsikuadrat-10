import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/learningContent';
import { ModuleId } from '../types';
import Mascot, { MascotMood } from './Mascot';
import QuadraticGraph from './QuadraticGraph';

interface ModuleLatihanProps {
  answers: Record<number, number>;
  quizScore: number;
  quizCompleted: boolean;
  onSelectAnswer: (questionId: number, optionIndex: number) => void;
  onResetQuiz: () => void;
  onNavigate: (module: ModuleId) => void;
}

export default function ModuleLatihan({
  answers,
  quizScore,
  quizCompleted,
  onSelectAnswer,
  onResetQuiz,
  onNavigate,
}: ModuleLatihanProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const q = QUIZ_QUESTIONS[currentIdx];
  const chosen = answers[q.id];
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === q.correctIndex;

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (item) => answers[item.id] === item.correctIndex
  ).length;

  let mascotMood: MascotMood = 'thinking';
  let mascotMessage =
    'Baca soal dengan teliti. Periksa tanda koefisien a, b, dan c sebelum memilih jawaban!';
  if (isAnswered) {
    if (isCorrect) {
      mascotMood = 'celebrate';
      mascotMessage = 'Benar! Kamu meraih +10 poin. Cek grafik pembahasannya di samping!';
    } else {
      mascotMood = 'alert';
      mascotMessage =
        'Belum tepat, tidak apa-apa! Pelajari langkah pembahasannya dan cek posisi grafiknya.';
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-rose-700 mb-1">Modul 04 · Latihan Soal</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Kuis Pemahaman Fungsi Kuadrat (10 Soal)
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white/95 border border-rose-200 px-4 py-2 text-sm font-bold text-slate-800 font-mono tabular-nums shadow-xs">
            Skor Kuis: <span className="text-rose-700">{quizScore}</span> / 100
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white/95 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Question Number Strip */}
      <div className="bg-white/95 backdrop-blur-xs border border-rose-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 w-full sm:w-auto">
          {QUIZ_QUESTIONS.map((item, idx) => {
            const ans = answers[item.id];
            const answered = ans !== undefined;
            const right = answered && ans === item.correctIndex;
            const active = !showSummary && idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setCurrentIdx(idx);
                }}
                className={`min-h-[40px] sm:w-10 sm:h-10 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white ring-2 ring-slate-900/20'
                    : answered
                      ? right
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-slate-600 font-medium shrink-0">
          <span className="font-mono tabular-nums">
            Terjawab: {answeredCount}/{QUIZ_QUESTIONS.length}
          </span>
          {quizCompleted && (
            <button
              type="button"
              onClick={() => setShowSummary(true)}
              className="text-rose-700 font-bold underline cursor-pointer"
            >
              Lihat Rekap Skor
            </button>
          )}
        </div>
      </div>

      {showSummary ? (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 backdrop-blur-xs border border-rose-200 rounded-2xl p-6 sm:p-10 text-center space-y-6 shadow-xs"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-600 to-pink-500 text-white flex items-center justify-center mx-auto shadow-xs">
            <Award className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Rekap Hasil Latihan Soal
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Kamu menjawab benar{' '}
              <span className="font-mono font-bold text-slate-900">
                {correctCount} dari {QUIZ_QUESTIONS.length}
              </span>{' '}
              soal dengan skor akhir{' '}
              <span className="font-mono font-bold text-rose-700">{quizScore} / 100</span>.
            </p>
          </div>

          <div className="max-w-lg mx-auto text-left">
            <Mascot
              mood={quizScore >= 70 ? 'celebrate' : 'happy'}
              size="sm"
              message={
                quizScore >= 80
                  ? 'Skor kamu luar biasa! Pemahaman fungsi kuadratmu sudah sangat matang untuk menghadapi Studi Kasus HOTS.'
                  : quizScore >= 60
                    ? 'Bagus! Kamu sudah memahami konsep dasarnya. Yuk lanjut ke Studi Kasus HOTS untuk menambah skor!'
                    : 'Jangan berkecil hati! Coba buka lagi Ringkasan Materi dan Simulasi Grafik, lalu ulangi kuis ini.'
              }
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onResetQuiz();
                setCurrentIdx(0);
                setShowSummary(false);
              }}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hots')}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 hover:from-indigo-700 hover:to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(67,56,202,0.75)] cursor-pointer active:translate-y-0.5"
            >
              <span>Lanjut ke Studi Kasus HOTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Card */}
          <motion.section
            key={q.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs"
          >
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>
                Soal {currentIdx + 1} dari {QUIZ_QUESTIONS.length} ·{' '}
                <span className="text-slate-800 font-semibold">{q.topic}</span>
              </span>
              <span className="font-mono">Bobot 10 poin</span>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {q.question}
            </h2>

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx];
                const isSelected = chosen === idx;
                const isOptionCorrect = idx === q.correctIndex;

                let cardStyle =
                  'bg-white border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                if (isAnswered) {
                  if (isOptionCorrect) {
                    cardStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                  } else if (isSelected && !isOptionCorrect) {
                    cardStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                  } else {
                    cardStyle = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => onSelectAnswer(q.id, idx)}
                    className={`w-full min-h-[48px] text-left rounded-xl border px-4 py-3 text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${cardStyle} ${
                      !isAnswered ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-bold w-6 h-6 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                        {letter}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </div>
                    {isAnswered && isOptionCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isOptionCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl border p-4 text-xs sm:text-sm leading-relaxed ${
                  isCorrect
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/70 border-amber-200 text-slate-800'
                }`}
              >
                <p className="font-bold mb-1">
                  {isCorrect ? 'Penjelasan Jawaban Benar:' : 'Pembahasan Langkah Penyelesaian:'}
                </p>
                <p>{q.explanation}</p>
              </motion.div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-rose-700 hover:bg-rose-50 disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              {currentIdx < QUIZ_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_3px_0_0_rgba(30,58,138,0.75)] cursor-pointer active:translate-y-0.5"
                >
                  <span>Soal Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSummary(true)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 hover:from-rose-700 hover:to-pink-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_3px_0_0_rgba(190,18,60,0.75)] cursor-pointer active:translate-y-0.5"
                >
                  <span>Lihat Rekap Skor</span>
                  <Award className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.section>

          {/* Side Visual Feedback & Graph */}
          <div className="lg:col-span-5 space-y-5">
            <Mascot mood={mascotMood} size="sm" message={mascotMessage} />

            {isAnswered && q.graphParams && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-2xl p-4 space-y-3 shadow-xs"
              >
                <p className="text-xs font-semibold text-slate-700">
                  Visualisasi Grafik Pembahasan
                </p>
                <QuadraticGraph
                  a={q.graphParams.a}
                  b={q.graphParams.b}
                  c={q.graphParams.c}
                  xDomain={[-6, 8]}
                  yDomain={[-10, 10]}
                  compact
                />
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('simulasi')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-white/95 px-4 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Sebelumnya: Simulasi</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('hots')}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 hover:from-indigo-700 hover:to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_0_rgba(67,56,202,0.75)] cursor-pointer active:translate-y-0.5"
        >
          <span>Lanjut: Studi Kasus HOTS</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
