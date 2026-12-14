import { ModuleId } from '../types';

interface PageBackdropProps {
  activeModule: ModuleId;
}

const BACKDROP_THEMES: Record<
  ModuleId,
  {
    bgClass: string;
    orbOne: string;
    orbTwo: string;
    orbThree: string;
    curveStroke: string;
  }
> = {
  cover: {
    bgClass: 'bg-gradient-to-br from-sky-50 via-indigo-50/70 to-amber-50/80',
    orbOne: 'bg-blue-300/30',
    orbTwo: 'bg-amber-300/30',
    orbThree: 'bg-emerald-300/25',
    curveStroke: '#3B82F6',
  },
  menu: {
    bgClass: 'bg-gradient-to-br from-blue-50 via-rose-50/50 to-emerald-50/70',
    orbOne: 'bg-sky-300/30',
    orbTwo: 'bg-rose-300/25',
    orbThree: 'bg-amber-300/25',
    curveStroke: '#6366F1',
  },
  pendahuluan: {
    bgClass: 'bg-gradient-to-br from-sky-50 via-blue-50/80 to-cyan-50',
    orbOne: 'bg-sky-300/30',
    orbTwo: 'bg-blue-300/25',
    orbThree: 'bg-teal-300/25',
    curveStroke: '#0284C7',
  },
  uraian: {
    bgClass: 'bg-gradient-to-br from-emerald-50 via-teal-50/70 to-lime-50/60',
    orbOne: 'bg-emerald-300/30',
    orbTwo: 'bg-teal-300/25',
    orbThree: 'bg-sky-300/20',
    curveStroke: '#059669',
  },
  simulasi: {
    bgClass: 'bg-gradient-to-br from-amber-50/80 via-orange-50/50 to-sky-50',
    orbOne: 'bg-amber-300/35',
    orbTwo: 'bg-orange-300/25',
    orbThree: 'bg-blue-300/25',
    curveStroke: '#D97706',
  },
  latihan: {
    bgClass: 'bg-gradient-to-br from-rose-50/80 via-pink-50/50 to-amber-50/60',
    orbOne: 'bg-rose-300/30',
    orbTwo: 'bg-pink-300/25',
    orbThree: 'bg-orange-300/25',
    curveStroke: '#E11D48',
  },
  hots: {
    bgClass: 'bg-gradient-to-br from-indigo-50 via-violet-50/70 to-sky-50',
    orbOne: 'bg-indigo-300/30',
    orbTwo: 'bg-violet-300/25',
    orbThree: 'bg-cyan-300/25',
    curveStroke: '#4F46E5',
  },
  refleksi: {
    bgClass: 'bg-gradient-to-br from-cyan-50 via-sky-50/70 to-emerald-50/60',
    orbOne: 'bg-cyan-300/30',
    orbTwo: 'bg-teal-300/25',
    orbThree: 'bg-blue-300/20',
    curveStroke: '#0891B2',
  },
  penutup: {
    bgClass: 'bg-gradient-to-br from-slate-100 via-blue-50/70 to-amber-50/60',
    orbOne: 'bg-blue-300/25',
    orbTwo: 'bg-amber-300/25',
    orbThree: 'bg-slate-300/30',
    curveStroke: '#334155',
  },
};

export default function PageBackdrop({ activeModule }: PageBackdropProps) {
  const theme = BACKDROP_THEMES[activeModule] || BACKDROP_THEMES.cover;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500 ${theme.bgClass}`}
    >
      {/* Soft colorful ambient radial washes */}
      <div
        className={`absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl ${theme.orbOne}`}
      />
      <div
        className={`absolute top-1/3 -right-28 w-[30rem] h-[30rem] rounded-full blur-3xl ${theme.orbTwo}`}
      />
      <div
        className={`absolute -bottom-32 left-1/3 w-[26rem] h-[26rem] rounded-full blur-3xl ${theme.orbThree}`}
      />

      {/* Subtle architectural math grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle sweeping decorative parabola curves in background */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-[0.12]"
      >
        <path
          d="M -60 840 Q 720 -120 1500 840"
          fill="none"
          stroke={theme.curveStroke}
          strokeWidth="3"
          strokeDasharray="10 10"
        />
        <path
          d="M 120 920 Q 720 120 1320 920"
          fill="none"
          stroke={theme.curveStroke}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
