import { HotsCase, QuizQuestion } from '../types';

export const LEARNING_OBJECTIVES = [
  {
    code: 'TP 1',
    title: 'Memahami Karakteristik Fungsi Kuadrat',
    description:
      'Mengidentifikasi bentuk umum f(x) = ax² + bx + c serta pengaruh nilai koefisien a, b, dan c terhadap bentuk dan posisi grafik parabola.',
  },
  {
    code: 'TP 2',
    title: 'Menentukan Unsur-Unsur Penting Grafik',
    description:
      'Menghitung persamaan sumbu simetri, koordinat titik puncak (titik balik maksimum/minimum), titik potong sumbu koordinat, serta nilai diskriminan.',
  },
  {
    code: 'TP 3',
    title: 'Menggambar & Menginterpretasi Grafik Dinamis',
    description:
      'Melukis sketsa grafik fungsi kuadrat pada bidang Kartesius serta membaca informasi matematis dari kurva parabola secara tepat.',
  },
  {
    code: 'TP 4',
    title: 'Menyusun Model & Menyelesaikan Masalah Kontekstual',
    description:
      'Menyusun persamaan fungsi kuadrat dari grafik atau titik yang diketahui dan menerapkannya untuk memecahkan masalah nyata (HOTS).',
  },
];

export interface ConceptNode {
  id: string;
  title: string;
  formula: string;
  summary: string;
  color: 'blue' | 'emerald' | 'amber' | 'rose' | 'indigo' | 'cyan';
  connections: string[];
}

export const CONCEPT_MAP_NODES: ConceptNode[] = [
  {
    id: 'bentuk-umum',
    title: 'Bentuk Umum',
    formula: 'f(x) = ax² + bx + c, a ≠ 0',
    summary:
      'Persamaan berderajat dua dengan x sebagai variabel bebas dan a, b, c bilangan real. Nilai a tidak boleh nol agar kurva tetap berbentuk parabola.',
    color: 'blue',
    connections: ['pengaruh-abc', 'diskriminan', 'menyusun'],
  },
  {
    id: 'pengaruh-abc',
    title: 'Peran Koefisien a, b, c',
    formula: 'a: arah · b: geser · c: potong Y',
    summary:
      'Jika a > 0 parabola terbuka ke atas (nilai minimum); jika a < 0 terbuka ke bawah (nilai maksimum). Nilai c menentukan titik potong sumbu Y di (0, c).',
    color: 'emerald',
    connections: ['sumbu-puncak', 'bentuk-umum'],
  },
  {
    id: 'diskriminan',
    title: 'Diskriminan (D)',
    formula: 'D = b² − 4ac',
    summary:
      'Menentukan banyak titik potong grafik dengan sumbu X: D > 0 memotong di 2 titik, D = 0 menyinggung di 1 titik, dan D < 0 tidak memotong sumbu X.',
    color: 'amber',
    connections: ['titik-potong', 'bentuk-umum'],
  },
  {
    id: 'sumbu-puncak',
    title: 'Sumbu Simetri & Titik Puncak',
    formula: 'xp = −b/(2a), yp = −D/(4a)',
    summary:
      'Garis x = xp membagi parabola menjadi dua bagian simetris. Titik (xp, yp) merupakan titik balik minimum (a > 0) atau maksimum (a < 0).',
    color: 'rose',
    connections: ['pengaruh-abc', 'menyusun'],
  },
  {
    id: 'titik-potong',
    title: 'Titik Potong Sumbu',
    formula: 'Sumbu X: f(x)=0 · Sumbu Y: (0, c)',
    summary:
      'Titik potong sumbu X dicari dengan pemfaktoran, melengkapkan kuadrat, atau rumus ABC. Titik potong sumbu Y langsung diperoleh saat x = 0.',
    color: 'cyan',
    connections: ['diskriminan', 'menyusun'],
  },
  {
    id: 'menyusun',
    title: 'Menyusun Fungsi Kuadrat',
    formula: 'a(x−xp)² + yp atau a(x−x₁)(x−x₂)',
    summary:
      'Gunakan bentuk puncak jika titik balik diketahui, bentuk akar jika dua titik potong sumbu X diketahui, atau eliminasi SPLTV jika 3 titik sembarang diketahui.',
    color: 'indigo',
    connections: ['bentuk-umum', 'sumbu-puncak', 'titik-potong'],
  },
];

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  graph: { a: number; b: number; c: number };
  steps: { label: string; detail: string }[];
  conclusion: string;
}

export const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'ex-1',
    title: 'Contoh 1: Menganalisis Unsur Grafik',
    problem: 'Tentukan unsur-unsur grafik dari fungsi kuadrat f(x) = x² − 4x + 3.',
    graph: { a: 1, b: -4, c: 3 },
    steps: [
      {
        label: 'Identifikasi koefisien',
        detail: 'a = 1, b = −4, c = 3. Karena a = 1 > 0, parabola terbuka ke atas dan memiliki nilai minimum.',
      },
      {
        label: 'Hitung Diskriminan (D)',
        detail: 'D = b² − 4ac = (−4)² − 4(1)(3) = 16 − 12 = 4 > 0 (memotong sumbu X di dua titik).',
      },
      {
        label: 'Sumbu simetri & titik puncak',
        detail: 'xp = −(−4)/(2·1) = 2. Substitusi x = 2 ke f(x): yp = 2² − 4(2) + 3 = −1. Titik puncak = (2, −1).',
      },
      {
        label: 'Titik potong sumbu koordinat',
        detail: 'Sumbu Y (x = 0): (0, 3). Sumbu X (y = 0): x² − 4x + 3 = (x − 1)(x − 3) = 0 → (1, 0) dan (3, 0).',
      },
    ],
    conclusion: 'Grafik terbuka ke atas dengan puncak minimum (2, −1), memotong sumbu X di (1, 0) dan (3, 0), serta sumbu Y di (0, 3).',
  },
  {
    id: 'ex-2',
    title: 'Contoh 2: Nilai Maksimum Fungsi',
    problem: 'Tentukan koordinat titik balik maksimum dari f(x) = −2x² + 8x + 1.',
    graph: { a: -2, b: 8, c: 1 },
    steps: [
      {
        label: 'Cek arah parabola',
        detail: 'a = −2 < 0, sehingga parabola terbuka ke bawah dan titik puncaknya merupakan titik balik maksimum.',
      },
      {
        label: 'Hitung sumbu simetri (xp)',
        detail: 'xp = −b / (2a) = −8 / (2 · (−2)) = −8 / (−4) = 2.',
      },
      {
        label: 'Hitung nilai maksimum (yp)',
        detail: 'yp = f(2) = −2(2)² + 8(2) + 1 = −8 + 16 + 1 = 9.',
      },
    ],
    conclusion: 'Koordinat titik balik maksimumnya adalah (2, 9) dengan nilai maksimum fungsi sebesar 9.',
  },
  {
    id: 'ex-3',
    title: 'Contoh 3: Menyusun Fungsi dari Titik Puncak',
    problem: 'Tentukan persamaan fungsi kuadrat yang memiliki titik puncak (1, −4) dan melalui titik (3, 4).',
    graph: { a: 2, b: -4, c: -2 },
    steps: [
      {
        label: 'Gunakan rumus bentuk puncak',
        detail: 'f(x) = a(x − xp)² + yp = a(x − 1)² − 4.',
      },
      {
        label: 'Substitusi titik yang dilalui (3, 4)',
        detail: '4 = a(3 − 1)² − 4 → 4 = 4a − 4 → 4a = 8 → a = 2.',
      },
      {
        label: 'Jabarkan ke bentuk umum',
        detail: 'f(x) = 2(x − 1)² − 4 = 2(x² − 2x + 1) − 4 = 2x² − 4x − 2.',
      },
    ],
    conclusion: 'Persamaan fungsi kuadrat yang memenuhi adalah f(x) = 2x² − 4x − 2.',
  },
  {
    id: 'ex-4',
    title: 'Contoh 4: Menyusun Fungsi dari Titik Potong Sumbu X',
    problem: 'Tentukan fungsi kuadrat yang memotong sumbu X di (−1, 0) dan (5, 0) serta memotong sumbu Y di (0, −5).',
    graph: { a: 1, b: -4, c: -5 },
    steps: [
      {
        label: 'Gunakan rumus bentuk akar',
        detail: 'f(x) = a(x − x₁)(x − x₂) = a(x + 1)(x − 5).',
      },
      {
        label: 'Substitusi titik (0, −5)',
        detail: '−5 = a(0 + 1)(0 − 5) → −5 = −5a → a = 1.',
      },
      {
        label: 'Jabarkan ke bentuk umum',
        detail: 'f(x) = 1(x + 1)(x − 5) = x² − 4x − 5.',
      },
    ],
    conclusion: 'Persamaan fungsi kuadrat tersebut adalah f(x) = x² − 4x − 5.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Karakteristik Koefisien',
    question: 'Diketahui fungsi kuadrat f(x) = −3x² + 6x − 5. Pernyataan yang benar mengenai grafik fungsi tersebut adalah...',
    options: [
      'Terbuka ke atas dan memiliki nilai minimum',
      'Terbuka ke bawah dan memiliki nilai maksimum',
      'Terbuka ke atas dan memotong sumbu Y di (0, 5)',
      'Terbuka ke bawah dan memotong sumbu Y di (0, 6)',
    ],
    correctIndex: 1,
    explanation:
      'Koefisien a = −3 < 0 menandakan parabola terbuka ke bawah sehingga memiliki nilai maksimum. Titik potong sumbu Y berada di (0, c) = (0, −5).',
    graphParams: { a: -3, b: 6, c: -5, highlightVertex: true },
  },
  {
    id: 2,
    topic: 'Diskriminan',
    question: 'Nilai diskriminan dari fungsi f(x) = 2x² − 6x + 5 dan kedudukan grafiknya terhadap sumbu X adalah...',
    options: [
      'D = 4, memotong sumbu X di dua titik',
      'D = 0, menyinggung sumbu X di satu titik',
      'D = −4, tidak memotong sumbu X (definit positif)',
      'D = −4, tidak memotong sumbu X (definit negatif)',
    ],
    correctIndex: 2,
    explanation:
      'D = b² − 4ac = (−6)² − 4(2)(5) = 36 − 40 = −4 < 0. Karena D < 0 dan a = 2 > 0, grafik selalu berada di atas sumbu X (definit positif).',
    graphParams: { a: 2, b: -6, c: 5 },
  },
  {
    id: 3,
    topic: 'Sumbu Simetri',
    question: 'Persamaan sumbu simetri dari grafik fungsi kuadrat f(x) = x² + 6x − 7 adalah...',
    options: ['x = −6', 'x = −3', 'x = 3', 'x = 6'],
    correctIndex: 1,
    explanation:
      'Rumus sumbu simetri adalah xp = −b / (2a). Dengan a = 1 dan b = 6, maka xp = −6 / (2 · 1) = −3.',
    graphParams: { a: 1, b: 6, c: -7, highlightVertex: true },
  },
  {
    id: 4,
    topic: 'Titik Puncak',
    question: 'Koordinat titik puncak (titik balik) grafik fungsi f(x) = x² − 2x − 8 adalah...',
    options: ['(1, −9)', '(−1, −5)', '(1, −7)', '(2, −8)'],
    correctIndex: 0,
    explanation:
      'xp = −(−2)/(2·1) = 1. Lalu yp = f(1) = 1² − 2(1) − 8 = 1 − 2 − 8 = −9. Jadi titik puncaknya adalah (1, −9).',
    graphParams: { a: 1, b: -2, c: -8, highlightVertex: true },
  },
  {
    id: 5,
    topic: 'Titik Potong Sumbu X',
    question: 'Titik potong grafik fungsi f(x) = 2x² − 5x − 3 dengan sumbu X adalah...',
    options: [
      '(−1/2, 0) dan (3, 0)',
      '(1/2, 0) dan (−3, 0)',
      '(−3/2, 0) dan (1, 0)',
      '(−1, 0) dan (3/2, 0)',
    ],
    correctIndex: 0,
    explanation:
      'Saat f(x) = 0: 2x² − 5x − 3 = (2x + 1)(x − 3) = 0, sehingga x = −1/2 atau x = 3. Titik potongnya adalah (−1/2, 0) dan (3, 0).',
    graphParams: { a: 2, b: -5, c: -3, highlightRoots: true },
  },
  {
    id: 6,
    topic: 'Nilai Fungsi & Koefisien c',
    question: 'Grafik fungsi kuadrat f(x) = x² − 4x + c memotong sumbu Y di titik (0, 7). Nilai dari f(3) adalah...',
    options: ['2', '4', '7', '10'],
    correctIndex: 1,
    explanation:
      'Memotong sumbu Y di (0, 7) berarti c = 7, sehingga f(x) = x² − 4x + 7. Maka f(3) = 3² − 4(3) + 7 = 9 − 12 + 7 = 4.',
    graphParams: { a: 1, b: -4, c: 7 },
  },
  {
    id: 7,
    topic: 'Menyusun Fungsi (Bentuk Puncak)',
    question: 'Persamaan fungsi kuadrat yang memiliki titik balik minimum (3, 2) dan melalui titik (1, 10) adalah...',
    options: [
      'f(x) = 2x² − 12x + 20',
      'f(x) = 2x² − 6x + 11',
      'f(x) = x² − 6x + 11',
      'f(x) = −2x² + 12x − 16',
    ],
    correctIndex: 0,
    explanation:
      'Gunakan f(x) = a(x − 3)² + 2. Substitusi (1, 10): 10 = a(1 − 3)² + 2 → 8 = 4a → a = 2. Jadi f(x) = 2(x² − 6x + 9) + 2 = 2x² − 12x + 20.',
    graphParams: { a: 2, b: -12, c: 20, highlightVertex: true },
  },
  {
    id: 8,
    topic: 'Grafik Menyinggung Sumbu X',
    question: 'Jika grafik fungsi f(x) = x² + kx + 9 menyinggung sumbu X, maka nilai k positif yang memenuhi adalah...',
    options: ['3', '6', '9', '18'],
    correctIndex: 1,
    explanation:
      'Syarat grafik menyinggung sumbu X adalah D = 0. Maka k² − 4(1)(9) = 0 → k² = 36 → k = 6 atau k = −6. Nilai k positif adalah 6.',
    graphParams: { a: 1, b: 6, c: 9, highlightRoots: true },
  },
  {
    id: 9,
    topic: 'Menyusun Fungsi (Bentuk Akar)',
    question: 'Suatu fungsi kuadrat memotong sumbu X di (−2, 0) dan (4, 0), serta memotong sumbu Y di (0, 8). Persamaan fungsinya adalah...',
    options: [
      'f(x) = x² − 2x − 8',
      'f(x) = −x² + 2x + 8',
      'f(x) = −2x² + 4x + 8',
      'f(x) = −x² − 2x + 8',
    ],
    correctIndex: 1,
    explanation:
      'Gunakan f(x) = a(x + 2)(x − 4). Substitusi (0, 8): 8 = a(2)(−4) = −8a → a = −1. Jadi f(x) = −(x² − 2x − 8) = −x² + 2x + 8.',
    graphParams: { a: -1, b: 2, c: 8, highlightRoots: true },
  },
  {
    id: 10,
    topic: 'Syarat Definit Positif',
    question: 'Agar grafik fungsi f(x) = (m − 1)x² − 4x + 2 selalu berada di atas sumbu X untuk setiap x bilangan real, batas nilai m adalah...',
    options: ['m > 1', 'm < 3', 'm > 3', '1 < m < 3'],
    correctIndex: 2,
    explanation:
      'Syarat definit positif: (1) a > 0 → m − 1 > 0 → m > 1; dan (2) D < 0 → (−4)² − 4(m − 1)(2) < 0 → 16 − 8m + 8 < 0 → 24 < 8m → m > 3. Irisan kedua syarat adalah m > 3.',
  },
];

export const HOTS_CASES: HotsCase[] = [
  {
    id: 'hots-fountain',
    title: 'Studi Kasus 1: Pancuran Air Mancur Taman Kota',
    subtitle: 'Analisis Ketinggian Maksimum dan Jangkauan Kolam',
    image: '/src/assets/images/hots_fountain_arc_1797252408292.jpg',
    imageAlt: 'Air mancur taman membentuk lintasan parabola simetris di atas kolam',
    context:
      'Dinas pertamanan memasang nosel air mancur di tepi kolam sepanjang 8 meter. Lintasan air dimodelkan dengan fungsi h(x) = −0,2x² + 1,6x + 0,4, dengan x adalah jarak mendatar dari pangkal nosel (meter) dan h(x) adalah ketinggian semburan air dari permukaan kolam (meter).',
    formulaLabel: 'h(x) = −0,2x² + 1,6x + 0,4',
    a: -0.2,
    b: 1.6,
    c: 0.4,
    xDomain: [-0.5, 9.5],
    yDomain: [-0.5, 4.5],
    xUnit: 'm',
    yUnit: 'm',
    questions: [
      {
        id: 'fountain-q1',
        prompt:
          'Pada jarak mendatar berapakah semburan air mencapai titik tertingginya, dan berapa ketinggian maksimum tersebut?',
        options: [
          'Jarak 4 m dengan tinggi maksimum 3,6 m',
          'Jarak 4 m dengan tinggi maksimum 3,2 m',
          'Jarak 3,6 m dengan tinggi maksimum 4 m',
          'Jarak 8 m dengan tinggi maksimum 4,4 m',
        ],
        correctIndex: 0,
        hint: 'Gunakan rumus sumbu simetri xp = −b / (2a), lalu substitusikan xp ke h(x).',
        explanation:
          'xp = −1,6 / (2 · (−0,2)) = −1,6 / (−0,4) = 4 meter. Ketinggian maksimumnya adalah h(4) = −0,2(4)² + 1,6(4) + 0,4 = −3,2 + 6,4 + 0,4 = 3,6 meter.',
      },
      {
        id: 'fountain-q2',
        prompt:
          'Jika panjang kolam tepat 8 meter dihitung dari pangkal nosel (x = 0 hingga x = 8), evaluasi apakah seluruh air jatuh di dalam kolam!',
        options: [
          'Ya, karena pada x = 8 ketinggian air sudah tepat 0 m',
          'Ya, karena jarak jatuh maksimum air adalah 7,8 m',
          'Tidak, karena pada x = 8 tinggi air masih 0,4 m sehingga jatuh di luar kolam (≈ 8,24 m)',
          'Tidak, karena air langsung jatuh pada jarak 4 m sebelum mencapai tepi',
        ],
        correctIndex: 2,
        hint: 'Hitung nilai h(8) terlebih dahulu. Jika h(8) > 0, artinya air masih berada di atas permukaan saat melewati ujung kolam.',
        explanation:
          'Saat x = 8, h(8) = −0,2(64) + 1,6(8) + 0,4 = −12,8 + 12,8 + 0,4 = 0,4 m > 0. Jika diselesaikan −0,2x² + 1,6x + 0,4 = 0, diperoleh x = 4 + √18 ≈ 8,24 m. Jadi air jatuh sedikit melewati batas kolam 8 meter.',
      },
    ],
  },
  {
    id: 'hots-basket',
    title: 'Studi Kasus 2: Tembakan Tiga Angka Bola Basket',
    subtitle: 'Menyusun Model Lintasan & Menguji Penghalang Pemain Bertahan',
    image: '/src/assets/images/hots_basketball_shot_1797252407013.jpg',
    imageAlt: 'Ilustrasi lintasan parabola bola basket menuju ring',
    context:
      'Raka melepaskan tembakan bola basket dari titik (0; 1,85) dengan satuan meter. Bola mencapai titik tertinggi pada jarak mendatar 3,5 m dengan ketinggian 4,30 m. Posisi ring basket berada pada jarak mendatar 6 m dan ketinggian standar 3,05 m.',
    formulaLabel: 'y(x) = −0,2(x − 3,5)² + 4,30',
    a: -0.2,
    b: 1.4,
    c: 1.85,
    xDomain: [-0.5, 7.5],
    yDomain: [0, 5.2],
    xUnit: 'm',
    yUnit: 'm',
    questions: [
      {
        id: 'basket-q1',
        prompt:
          'Berdasarkan titik pelepasan (0; 1,85) dan titik puncak (3,5; 4,30), bagaimana bentuk umum persamaan lintasan bola tersebut?',
        options: [
          'y = −0,2x² + 1,4x + 1,85',
          'y = −0,4x² + 2,8x + 1,85',
          'y = −0,2x² + 3,5x + 1,85',
          'y = −0,25x² + 1,75x + 1,85',
        ],
        correctIndex: 0,
        hint: 'Gunakan bentuk puncak y = a(x − 3,5)² + 4,30 lalu substitusikan (0; 1,85) untuk menemukan a.',
        explanation:
          '1,85 = a(0 − 3,5)² + 4,30 → 12,25a = −2,45 → a = −0,2. Dijabarkan: y = −0,2(x² − 7x + 12,25) + 4,30 = −0,2x² + 1,4x − 2,45 + 4,30 = −0,2x² + 1,4x + 1,85.',
      },
      {
        id: 'basket-q2',
        prompt:
          'Seorang pemain bertahan berdiri pada x = 2 m dan mampu melompat setinggi 3,50 m. Apakah bola berhasil melewati blok pemain tersebut dan tepat masuk ring di x = 6 m?',
        options: [
          'Bola terkena blok karena pada x = 2 m tingginya hanya 3,15 m',
          'Bola melewati blok (y = 3,85 m > 3,50 m) dan tepat masuk ring (y = 3,05 m)',
          'Bola melewati blok, tetapi melambung di atas ring di x = 6 m (y = 3,45 m)',
          'Bola tepat menyentuh tangan pemblok pada ketinggian 3,50 m',
        ],
        correctIndex: 1,
        hint: 'Hitung nilai y(2) untuk mengecek blok dan y(6) untuk mengecek posisi bola terhadap tinggi ring 3,05 m.',
        explanation:
          'Pada x = 2: y(2) = −0,2(2 − 3,5)² + 4,30 = −0,45 + 4,30 = 3,85 m (aman di atas jangkauan 3,50 m). Pada x = 6: y(6) = −0,2(6 − 3,5)² + 4,30 = −1,25 + 4,30 = 3,05 m (tepat masuk ring!).',
      },
    ],
  },
  {
    id: 'hots-garden',
    title: 'Studi Kasus 3: Optimalisasi Taman Baca Sekolah',
    subtitle: 'Pemodelan Luas Maksimum dan Pertidaksamaan Luas Minimal',
    context:
      'OSIS merancang taman baca persegi panjang yang satu sisinya menempel langsung pada dinding aula (tidak butuh pagar). Tersedia pagar pembatas sepanjang 40 meter untuk ketiga sisi lainnya. Jika panjang sisi yang tegak lurus dinding adalah x meter, maka fungsi luas taman adalah L(x) = x(40 − 2x) = −2x² + 40x.',
    formulaLabel: 'L(x) = −2x² + 40x',
    a: -2,
    b: 40,
    c: 0,
    xDomain: [-1, 21],
    yDomain: [-20, 230],
    xUnit: 'm',
    yUnit: 'm²',
    questions: [
      {
        id: 'garden-q1',
        prompt:
          'Berapa ukuran panjang dan lebar taman baca agar luasnya mencapai nilai maksimum, serta berapa luas maksimumnya?',
        options: [
          'x = 10 m dan sisi sejajar dinding 20 m; luas maksimum 200 m²',
          'x = 15 m dan sisi sejajar dinding 10 m; luas maksimum 150 m²',
          'x = 10 m dan sisi sejajar dinding 10 m; luas maksimum 100 m²',
          'x = 20 m dan sisi sejajar dinding 20 m; luas maksimum 400 m²',
        ],
        correctIndex: 0,
        hint: 'Cari sumbu simetri xp = −b/(2a) dari L(x) = −2x² + 40x, lalu hitung sisi sejajar dinding (40 − 2x) dan L(xp).',
        explanation:
          'xp = −40 / (2 · (−2)) = 10 m. Sisi sejajar dinding = 40 − 2(10) = 20 m. Luas maksimum L(10) = −2(10)² + 40(10) = 200 m².',
      },
      {
        id: 'garden-q2',
        prompt:
          'Sekolah mensyaratkan luas taman baca minimal 150 m² agar memuat rak buku dan meja baca. Rentang ukuran x yang memenuhi syarat adalah...',
        options: [
          '0 ≤ x ≤ 10 meter',
          '5 ≤ x ≤ 15 meter',
          '10 ≤ x ≤ 20 meter',
          'x ≥ 15 meter',
        ],
        correctIndex: 1,
        hint: 'Selesaikan pertidaksamaan −2x² + 40x ≥ 150 dengan mencari batas akar persamaannya.',
        explanation:
          '−2x² + 40x ≥ 150 → 2x² − 40x + 150 ≤ 0 → x² − 20x + 75 ≤ 0 → (x − 5)(x − 15) ≤ 0. Karena kurva terbuka ke bawah, L(x) ≥ 150 tercapai pada rentang 5 ≤ x ≤ 15 meter.',
      },
    ],
  },
];
