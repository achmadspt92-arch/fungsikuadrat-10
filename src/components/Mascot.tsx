import { motion } from 'motion/react';

export type MascotMood = 'welcome' | 'happy' | 'thinking' | 'celebrate' | 'alert';

interface MascotProps {
  mood?: MascotMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Mascot({
  mood = 'welcome',
  message,
  size = 'md',
  className = '',
}: MascotProps) {
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44',
  }[size];

  const isAlert = mood === 'alert';
  const isCelebrate = mood === 'celebrate';
  const isThinking = mood === 'thinking';

  return (
    <div className={`flex flex-col sm:flex-row items-center gap-4 ${className}`}>
      <motion.div
        className={`relative shrink-0 select-none ${sizeClasses}`}
        animate={
          isAlert
            ? { x: [-4, 4, -3, 3, 0] }
            : isCelebrate
              ? { y: [0, -10, 0, -6, 0], rotate: [0, -3, 3, 0] }
              : { y: [0, -6, 0] }
        }
        transition={
          isAlert
            ? { duration: 0.45, ease: 'easeInOut' }
            : isCelebrate
              ? { duration: 1.2, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }
              : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <svg
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
          aria-label="Maskot Piko si Burung Hantu Parabola"
        >
          {/* Soft halo shadow */}
          <ellipse cx="90" cy="166" rx="44" ry="8" fill="#CBD5E1" opacity="0.55" />

          {/* Floating mini parabola curve accent behind head */}
          <motion.path
            d="M26 42 Q 90 -8 154 42"
            stroke={isAlert ? '#E11D48' : '#3B82F6'}
            strokeWidth="3"
            strokeDasharray="6 5"
            strokeLinecap="round"
            fill="none"
            animate={{ strokeDashoffset: [0, -22] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <circle cx="90" cy="17" r="4.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Owl Body */}
          <rect x="42" y="54" width="96" height="98" rx="44" fill="#1E40AF" />
          {/* Belly Patch */}
          <ellipse cx="90" cy="116" rx="33" ry="30" fill="#EFF6FF" />
          {/* Parabolic smile pattern on belly */}
          <path
            d="M72 114 Q 90 132 108 114"
            stroke="#93C5FD"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Left Wing (Waving) */}
          <motion.g
            style={{ transformOrigin: '45px 92px' }}
            animate={
              mood === 'welcome' || mood === 'happy' || isCelebrate
                ? { rotate: [0, -24, 6, -20, 0] }
                : { rotate: [0, -5, 0] }
            }
            transition={{
              duration: mood === 'welcome' || isCelebrate ? 1.8 : 3,
              repeat: Infinity,
              repeatDelay: 0.8,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M44 82 C 20 88, 16 116, 36 126 C 46 130, 50 112, 48 92 Z"
              fill="#1D4ED8"
              stroke="#1E3A8A"
              strokeWidth="2"
            />
          </motion.g>

          {/* Right Wing */}
          <motion.g
            style={{ transformOrigin: '135px 92px' }}
            animate={
              isCelebrate
                ? { rotate: [0, 22, -4, 18, 0] }
                : isThinking
                  ? { rotate: [0, 14, 14, 0] }
                  : { rotate: [0, 4, 0] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M136 82 C 160 88, 164 116, 144 126 C 134 130, 130 112, 132 92 Z"
              fill="#1D4ED8"
              stroke="#1E3A8A"
              strokeWidth="2"
            />
          </motion.g>

          {/* Ear Tufts */}
          <path d="M50 64 L36 38 L66 54 Z" fill="#1E3A8A" />
          <path d="M130 64 L144 38 L114 54 Z" fill="#1E3A8A" />
          <path d="M51 60 L43 44 L61 54 Z" fill="#F59E0B" />
          <path d="M129 60 L137 44 L119 54 Z" fill="#F59E0B" />

          {/* Face Mask */}
          <ellipse cx="70" cy="78" rx="20" ry="18" fill="#FFFFFF" />
          <ellipse cx="110" cy="78" rx="20" ry="18" fill="#FFFFFF" />

          {/* Glasses Frame (Scholarly look) */}
          <circle
            cx="70"
            cy="78"
            r="17"
            stroke="#0F172A"
            strokeWidth="3"
            fill="rgba(219, 234, 254, 0.25)"
          />
          <circle
            cx="110"
            cy="78"
            r="17"
            stroke="#0F172A"
            strokeWidth="3"
            fill="rgba(219, 234, 254, 0.25)"
          />
          <line x1="87" y1="78" x2="93" y2="78" stroke="#0F172A" strokeWidth="3" />

          {/* Animated Blinking Eyes */}
          <motion.g
            style={{ transformOrigin: '90px 78px' }}
            animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              times: [0, 0.45, 0.48, 0.51, 1],
            }}
          >
            <circle cx={isThinking ? 72 : 70} cy={isThinking ? 75 : 78} r="7.5" fill="#0F172A" />
            <circle cx={isThinking ? 112 : 110} cy={isThinking ? 75 : 78} r="7.5" fill="#0F172A" />
            <circle cx={isThinking ? 74 : 72.5} cy={isThinking ? 72.5 : 75} r="2.5" fill="#FFFFFF" />
            <circle cx={isThinking ? 114 : 112.5} cy={isThinking ? 72.5 : 75} r="2.5" fill="#FFFFFF" />
          </motion.g>

          {/* Cheeks */}
          <circle cx="54" cy="90" r="4.5" fill="#FDA4AF" opacity="0.7" />
          <circle cx="126" cy="90" r="4.5" fill="#FDA4AF" opacity="0.7" />

          {/* Beak */}
          <path d="M84 84 L96 84 L90 95 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />

          {/* Feet */}
          <path d="M68 150 L62 162 M68 150 L68 163 M68 150 L74 162" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M112 150 L106 162 M112 150 L112 163 M112 150 L118 162" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />

          {/* Graduation / Math Cap Pin */}
          <circle cx="90" cy="54" r="7" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x="90"
            y="57.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            x²
          </text>
        </svg>
      </motion.div>

      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className={`relative rounded-xl px-4 py-3 text-sm leading-relaxed border ${
            isAlert
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-white border-slate-200 text-slate-700 shadow-xs'
          }`}
        >
          <p className="font-semibold text-slate-900 text-xs mb-0.5">
            Piko · Asisten Belajar Parabola
          </p>
          <p>{message}</p>
        </motion.div>
      )}
    </div>
  );
}
