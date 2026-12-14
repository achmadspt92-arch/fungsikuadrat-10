import { useEffect, useState } from 'react';
import {
  BookOpen,
  FileCheck2,
  Home,
  Lightbulb,
  SlidersHorizontal,
} from 'lucide-react';
import CoverPage from './components/CoverPage';
import MainMenu from './components/MainMenu';
import ModuleHots from './components/ModuleHots';
import ModuleLatihan from './components/ModuleLatihan';
import ModulePendahuluan from './components/ModulePendahuluan';
import ModulePenutup from './components/ModulePenutup';
import ModuleRefleksi from './components/ModuleRefleksi';
import ModuleSimulasi from './components/ModuleSimulasi';
import ModuleUraianMateri from './components/ModuleUraianMateri';
import PageBackdrop from './components/PageBackdrop';
import { QUIZ_QUESTIONS } from './data/learningContent';
import { AppProgress, ModuleId, ReflectionData, StudentProfile } from './types';

const STORAGE_KEY_PROFILE = 'kuadralab_profile_v1';
const STORAGE_KEY_PROGRESS = 'kuadralab_progress_v1';

const DEFAULT_PROFILE: StudentProfile = {
  name: '',
  kelas: '',
  jenjang: 'SMA',
};

const DEFAULT_REFLECTION: ReflectionData = {
  mood: '',
  confidenceGrafik: 3,
  confidenceTitikPuncak: 3,
  confidenceDiskriminan: 3,
  confidenceMenyusun: 3,
  learnedMost: '',
  difficultPart: '',
  nextGoal: '',
};

const DEFAULT_PROGRESS: AppProgress = {
  visitedModules: [],
  simulasiChallengesSolved: [],
  quizScore: 0,
  quizAnswers: {},
  quizCompleted: false,
  hotsSolvedIds: [],
  hotsScore: 0,
  reflection: DEFAULT_REFLECTION,
};

const NAV_ITEMS: {
  id: ModuleId;
  label: string;
  shortLabel: string;
  icon: typeof Home;
  blockClass: string;
  ringClass: string;
}[] = [
  {
    id: 'menu',
    label: 'Menu Utama',
    shortLabel: 'Menu',
    icon: Home,
    blockClass:
      'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 shadow-[0_2px_0_0_rgba(29,78,216,0.7)]',
    ringClass: 'ring-blue-500',
  },
  {
    id: 'uraian',
    label: 'Materi',
    shortLabel: 'Materi',
    icon: BookOpen,
    blockClass:
      'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 shadow-[0_2px_0_0_rgba(4,120,87,0.7)]',
    ringClass: 'ring-emerald-500',
  },
  {
    id: 'simulasi',
    label: 'Simulasi',
    shortLabel: 'Simulasi',
    icon: SlidersHorizontal,
    blockClass:
      'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-[0_2px_0_0_rgba(180,83,9,0.7)]',
    ringClass: 'ring-amber-500',
  },
  {
    id: 'latihan',
    label: 'Latihan',
    shortLabel: 'Latihan',
    icon: FileCheck2,
    blockClass:
      'bg-gradient-to-r from-rose-600 to-pink-500 hover:from-rose-700 hover:to-pink-600 shadow-[0_2px_0_0_rgba(190,18,60,0.7)]',
    ringClass: 'ring-rose-500',
  },
  {
    id: 'hots',
    label: 'HOTS',
    shortLabel: 'HOTS',
    icon: Lightbulb,
    blockClass:
      'bg-gradient-to-r from-indigo-600 to-violet-500 hover:from-indigo-700 hover:to-violet-600 shadow-[0_2px_0_0_rgba(67,56,202,0.7)]',
    ringClass: 'ring-indigo-500',
  },
];

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [progress, setProgress] = useState<AppProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (!saved) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        reflection: { ...DEFAULT_REFLECTION, ...(parsed.reflection || {}) },
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const isEnrolled = profile.name.trim().length > 0 && profile.kelas.trim().length > 0;
  const [activeModule, setActiveModule] = useState<ModuleId>(() =>
    isEnrolled ? 'menu' : 'cover'
  );
  const [gateNotice, setGateNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    } catch {
      // ignore storage quota issues
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore storage quota issues
    }
  }, [progress]);

  const navigateTo = (target: ModuleId) => {
    if (target !== 'cover' && !isEnrolled) {
      setGateNotice(true);
      setActiveModule('cover');
      setTimeout(() => setGateNotice(false), 3500);
      return;
    }

    setActiveModule(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (target !== 'cover' && target !== 'menu') {
      setProgress((prev) =>
        prev.visitedModules.includes(target)
          ? prev
          : { ...prev, visitedModules: [...prev.visitedModules, target] }
      );
    }
  };

  const handleSaveProfileAndStart = (newProfile: StudentProfile) => {
    setProfile(newProfile);
    setGateNotice(false);
    setActiveModule('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSolveChallenge = (challengeId: string) => {
    setProgress((prev) => {
      if (prev.simulasiChallengesSolved.includes(challengeId)) return prev;
      return {
        ...prev,
        simulasiChallengesSolved: [...prev.simulasiChallengesSolved, challengeId],
      };
    });
  };

  const handleSelectQuizAnswer = (questionId: number, optionIndex: number) => {
    setProgress((prev) => {
      if (prev.quizAnswers[questionId] !== undefined) return prev;
      const nextAnswers = { ...prev.quizAnswers, [questionId]: optionIndex };
      const correctCount = QUIZ_QUESTIONS.filter(
        (q) => nextAnswers[q.id] === q.correctIndex
      ).length;
      const nextScore = correctCount * 10;
      const completed = Object.keys(nextAnswers).length === QUIZ_QUESTIONS.length;
      return {
        ...prev,
        quizAnswers: nextAnswers,
        quizScore: nextScore,
        quizCompleted: completed,
      };
    });
  };

  const handleResetQuiz = () => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {},
      quizScore: 0,
      quizCompleted: false,
    }));
  };

  const handleSolveHots = (subId: string, isCorrect: boolean) => {
    if (!isCorrect) return;
    setProgress((prev) => {
      if (prev.hotsSolvedIds.includes(subId)) return prev;
      const nextIds = [...prev.hotsSolvedIds, subId];
      return {
        ...prev,
        hotsSolvedIds: nextIds,
        hotsScore: nextIds.length * 10,
      };
    });
  };

  const handleSaveReflection = (data: ReflectionData) => {
    setProgress((prev) => ({
      ...prev,
      reflection: data,
    }));
  };

  const handleResetAll = () => {
    setProgress(DEFAULT_PROGRESS);
    setActiveModule('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const simulationBonus = progress.simulasiChallengesSolved.length * 10;
  const totalScore = progress.quizScore + progress.hotsScore + simulationBonus;

  return (
    <div className="min-h-screen flex flex-col relative text-slate-900 overflow-x-hidden">
      <PageBackdrop activeModule={activeModule} />

      {/* Three-Zone Top Bar Contract (Desktop & Mobile Responsive) */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single Text Element Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo(isEnrolled ? 'menu' : 'cover')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            KuadraLab
          </button>

          {/* Zone 2: 5 Concise Single-Line Colorful Block Navigation Buttons (Tablet/Desktop) */}
          <nav
            aria-label="Navigasi Modul Utama"
            className="hidden md:flex items-center gap-2.5 text-xs font-bold"
          >
            {NAV_ITEMS.map((navItem) => {
              const isActive = activeModule === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => navigateTo(navItem.id)}
                  className={`whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-white transition-all cursor-pointer active:translate-y-0.5 ${navItem.blockClass} ${
                    isActive
                      ? `ring-2 ring-offset-2 ${navItem.ringClass} scale-[1.03]`
                      : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  {navItem.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            {isEnrolled ? (
              <button
                type="button"
                onClick={() => navigateTo('menu')}
                className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow-xs transition-all whitespace-nowrap shrink-0 font-mono tabular-nums cursor-pointer active:translate-y-0.5"
              >
                Skor: {totalScore} poin
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setGateNotice(true);
                  setTimeout(() => setGateNotice(false), 3500);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl hover:from-amber-600 hover:to-orange-600 shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer active:translate-y-0.5"
              >
                Isi Sampul
              </button>
            )}
          </div>
        </div>
      </header>

      {gateNotice && (
        <div className="relative z-20 bg-rose-600 text-white text-xs sm:text-sm font-medium text-center py-2 px-4">
          Silakan masukkan Nama Pengguna dan Kelas pada Halaman Sampul terlebih dahulu untuk membuka menu pembelajaran.
        </div>
      )}

      {/* Main View Router */}
      <main
        className={`flex-1 relative z-10 ${
          isEnrolled && activeModule !== 'cover' ? 'pb-20 md:pb-0' : ''
        }`}
      >
        {activeModule === 'cover' && (
          <CoverPage profile={profile} onSaveAndStart={handleSaveProfileAndStart} />
        )}

        {activeModule === 'menu' && isEnrolled && (
          <MainMenu
            profile={profile}
            progress={progress}
            totalScore={totalScore}
            onNavigate={navigateTo}
            onEditProfile={() => navigateTo('cover')}
          />
        )}

        {activeModule === 'pendahuluan' && isEnrolled && (
          <ModulePendahuluan onNavigate={navigateTo} />
        )}

        {activeModule === 'uraian' && isEnrolled && (
          <ModuleUraianMateri onNavigate={navigateTo} />
        )}

        {activeModule === 'simulasi' && isEnrolled && (
          <ModuleSimulasi
            solvedChallenges={progress.simulasiChallengesSolved}
            onSolveChallenge={handleSolveChallenge}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'latihan' && isEnrolled && (
          <ModuleLatihan
            answers={progress.quizAnswers}
            quizScore={progress.quizScore}
            quizCompleted={progress.quizCompleted}
            onSelectAnswer={handleSelectQuizAnswer}
            onResetQuiz={handleResetQuiz}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'hots' && isEnrolled && (
          <ModuleHots
            solvedIds={progress.hotsSolvedIds}
            hotsScore={progress.hotsScore}
            onSolveSubQuestion={handleSolveHots}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'refleksi' && isEnrolled && (
          <ModuleRefleksi
            profile={profile}
            totalScore={totalScore}
            quizScore={progress.quizScore}
            hotsScore={progress.hotsScore}
            reflection={progress.reflection}
            onSaveReflection={handleSaveReflection}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'penutup' && isEnrolled && (
          <ModulePenutup
            profile={profile}
            totalScore={totalScore}
            onNavigate={navigateTo}
            onResetAllProgress={handleResetAll}
          />
        )}
      </main>

      {/* Mobile Bottom Colorful 5-Block Navigation Bar (<768px only) */}
      {isEnrolled && activeModule !== 'cover' && (
        <nav
          aria-label="Navigasi Modul Cepat"
          className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-1.5 no-print"
        >
          <div className="grid grid-cols-5 gap-1.5">
            {NAV_ITEMS.map((navItem) => {
              const Icon = navItem.icon;
              const isActive = activeModule === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => navigateTo(navItem.id)}
                  className={`min-h-[44px] rounded-xl px-1 py-1 text-white flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer active:translate-y-0.5 ${navItem.blockClass} ${
                    isActive
                      ? `ring-2 ring-offset-1 ${navItem.ringClass} scale-[1.03]`
                      : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-bold leading-none whitespace-nowrap">
                    {navItem.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Clean Quiet Footer */}
      <footer
        className={`border-t border-slate-200/80 bg-white/90 py-5 px-4 sm:px-6 lg:px-8 relative z-10 no-print ${
          isEnrolled && activeModule !== 'cover' ? 'mb-16 md:mb-0' : ''
        }`}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            KuadraLab · Media Pembelajaran Interaktif Matematika Kelas X (Fungsi Kuadrat)
          </span>
          {isEnrolled && (
            <button
              type="button"
              onClick={() => navigateTo('penutup')}
              className="text-slate-600 hover:text-blue-700 font-medium cursor-pointer"
            >
              Referensi & Identitas Pengembang
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
