export type ModuleId =
  | 'cover'
  | 'menu'
  | 'pendahuluan'
  | 'uraian'
  | 'simulasi'
  | 'latihan'
  | 'hots'
  | 'refleksi'
  | 'penutup';

export type Jenjang = 'SMA' | 'MA' | 'SMK';

export interface StudentProfile {
  name: string;
  kelas: string;
  jenjang: Jenjang;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  graphParams?: {
    a: number;
    b: number;
    c: number;
    highlightVertex?: boolean;
    highlightRoots?: boolean;
  };
}

export interface HotsSubQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface HotsCase {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  context: string;
  formulaLabel: string;
  a: number;
  b: number;
  c: number;
  xDomain: [number, number];
  yDomain: [number, number];
  xUnit: string;
  yUnit: string;
  questions: HotsSubQuestion[];
}

export interface ReflectionData {
  mood: 'semangat' | 'penasaran' | 'paham' | 'tertantang' | '';
  confidenceGrafik: number;
  confidenceTitikPuncak: number;
  confidenceDiskriminan: number;
  confidenceMenyusun: number;
  learnedMost: string;
  difficultPart: string;
  nextGoal: string;
  savedAt?: string;
}

export interface AppProgress {
  visitedModules: ModuleId[];
  simulasiChallengesSolved: string[];
  quizScore: number;
  quizAnswers: Record<number, number>;
  quizCompleted: boolean;
  hotsSolvedIds: string[];
  hotsScore: number;
  reflection: ReflectionData;
}
