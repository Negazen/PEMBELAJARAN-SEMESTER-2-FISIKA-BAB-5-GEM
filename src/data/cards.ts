import { ActionCardDef, PhysicsCard, SubbabId, SubbabMeta } from '../types/game';

export const TEAM_PALETTE = [
  { name: 'Tim Maxwell', colorHex: '#0284C7' },
  { name: 'Tim Hertz', colorHex: '#D97706' },
  { name: 'Tim Herschel', colorHex: '#059669' },
  { name: 'Tim Reber', colorHex: '#4F46E5' },
];

export const SUBBAB_META: Record<SubbabId, SubbabMeta> = {
  A: {
    id: 'A',
    shortTitle: 'A. Perambatan',
    fullTitle: 'Perambatan Gelombang Elektromagnetik',
    bookPages: 'hlm. 97–100',
    accentHex: '#0284C7',
    softBg: 'bg-sky-50',
    borderClass: 'border-sky-200',
    textClass: 'text-sky-700',
    badgeBg: 'bg-sky-600',
    solidBtn: 'bg-sky-700 hover:bg-sky-800',
    defaultLogFreq: 8,
  },
  B: {
    id: 'B',
    shortTitle: 'B. Spektrum',
    fullTitle: 'Spektrum Gelombang Elektromagnetik',
    bookPages: 'hlm. 100–103',
    accentHex: '#4F46E5',
    softBg: 'bg-indigo-50',
    borderClass: 'border-indigo-200',
    textClass: 'text-indigo-700',
    badgeBg: 'bg-indigo-600',
    solidBtn: 'bg-indigo-700 hover:bg-indigo-800',
    defaultLogFreq: 14.7,
  },
  C: {
    id: 'C',
    shortTitle: 'C. Energi',
    fullTitle: 'Energi & Intensitas GEM',
    bookPages: 'hlm. 103–105',
    accentHex: '#D97706',
    softBg: 'bg-amber-50',
    borderClass: 'border-amber-200',
    textClass: 'text-amber-800',
    badgeBg: 'bg-amber-600',
    solidBtn: 'bg-amber-600 hover:bg-amber-700',
    defaultLogFreq: 14.5,
  },
  D: {
    id: 'D',
    shortTitle: 'D. Aplikasi',
    fullTitle: 'Pemanfaatan & Dampak GEM',
    bookPages: 'hlm. 105–111',
    accentHex: '#059669',
    softBg: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    textClass: 'text-emerald-700',
    badgeBg: 'bg-emerald-600',
    solidBtn: 'bg-emerald-700 hover:bg-emerald-800',
    defaultLogFreq: 10.5,
  },
};

export const SUBBAB_ORDER: SubbabId[] = ['A', 'B', 'C', 'D'];

export const ACTION_CARDS: ActionCardDef[] = [
  {
    id: 'double',
    name: 'Amplifikasi ×2',
    shortRule: 'Gandakan poin kartu ini (benar = 2× poin).',
    accentClass: 'text-amber-800 bg-amber-50 border-amber-200 hover:bg-amber-100',
  },
  {
    id: 'pass',
    name: 'Oper Soal',
    shortRule: 'Lempar kartu aktif ke tim lawan untuk diuji.',
    accentClass: 'text-indigo-800 bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
  },
  {
    id: 'shield',
    name: 'Perisai Faraday',
    shortRule: 'Lindungi tim dari penalti salah atau Oper Soal.',
    accentClass: 'text-sky-800 bg-sky-50 border-sky-200 hover:bg-sky-100',
  },
  {
    id: 'hint',
    name: 'Resonansi (Petunjuk)',
    shortRule: 'Buka rumus & petunjuk konsep singkat.',
    accentClass: 'text-emerald-800 bg-emerald-50 border-emerald-200 hover:bg-emerald-100',
  },
];

export const ALL_CARDS: PhysicsCard[] = [
  // ==========================================================
  // SUBBAB A: PERAMBATAN GELOMBANG ELEKTROMAGNETIK (8 Kartu)
  // ==========================================================
  {
    id: 'A1',
    code: 'A-100',
    subbab: 'A',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Hipotesis Maxwell (1865)',
    prompt:
      'Siapakah ilmuwan yang pertama kali menyatakan bahwa perubahan medan magnet menimbulkan medan listrik dan sebaliknya?',
    sourceRef: 'Subbab A · hlm. 97',
    hint: 'Ilmuwan yang merangkum hukum Oersted, Faraday, dan Ampère (1865).',
    options: [
      'James Clerk Maxwell',
      'William Herschel',
      'Grote Reber',
      'Michael Faraday',
    ],
    correctIndex: 0,
    explanation:
      'James Clerk Maxwell (1865) membuktikan bahwa perubahan medan listrik dan medan magnet saling membangkitkan membentuk gelombang elektromagnetik.',
    labLogFreq: 8,
  },
  {
    id: 'A2',
    code: 'A-100b',
    subbab: 'A',
    difficulty: 'Dasar',
    points: 100,
    type: 'truefalse',
    title: 'Medium Perambatan',
    prompt:
      'Benar atau Salah: Gelombang elektromagnetik termasuk gelombang mekanik sehingga mutlak memerlukan medium udara atau zat cair untuk merambat.',
    sourceRef: 'Subbab A · hlm. 97',
    hint: 'Ingat bagaimana cahaya Matahari dapat sampai ke Bumi melewati ruang angkasa yang hampa.',
    correctBoolean: false,
    explanation:
      'Salah. Gelombang mekanik memerlukan medium, sedangkan gelombang elektromagnetik TIDAK memerlukan medium sehingga dapat merambat di ruang hampa (vakum).',
    labLogFreq: 14.6,
    labMedium: 'vacuum',
  },
  {
    id: 'A3',
    code: 'A-100c',
    subbab: 'A',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Arah Getar & Arah Rambat',
    prompt:
      'Pada gelombang elektromagnetik yang merambat sepanjang sumbu +x, bagaimanakah posisi arah medan listrik (E) dan medan magnet (B)?',
    sourceRef: 'Subbab A · hlm. 98',
    hint: 'Gelombang elektromagnetik bersifat transversal tiga dimensi.',
    options: [
      'E sejajar dengan B, keduanya sejajar arah rambat x',
      'E tegak lurus B, dan keduanya tegak lurus arah rambat x',
      'E tegak lurus arah rambat, sedangkan B sejajar arah rambat',
      'E dan B membentuk sudut 45° terhadap sumbu x',
    ],
    correctIndex: 1,
    explanation:
      'Arah medan magnet selalu tegak lurus dengan arah medan listrik, dan keduanya selalu tegak lurus terhadap arah perambatan gelombang (gelombang transversal).',
    labLogFreq: 9.5,
  },
  {
    id: 'A4',
    code: 'A-200',
    subbab: 'A',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Rumus Laju Vakum Maxwell',
    prompt:
      'Persamaan manakah yang digunakan Maxwell untuk menghitung laju rambat gelombang elektromagnetik di ruang hampa?',
    sourceRef: 'Persamaan (5-3) · hlm. 99',
    formula: 'ε₀ = 8,85 × 10⁻¹² C²/Nm² · μ₀ = 4π × 10⁻⁷ Tm/A',
    hint: 'Hasil perhitungannya harus mendekati 3 × 10⁸ m/s.',
    options: [
      'v = √(ε₀ · μ₀)',
      'v = 1 / √(ε₀ · μ₀)',
      'v = ε₀ / μ₀',
      'v = μ₀ / ε₀',
    ],
    correctIndex: 1,
    explanation:
      'Secara teori Maxwell menurunkan v = 1 / √(ε₀μ₀). Dengan memasukkan permitivitas vakum ε₀ dan permeabilitas vakum μ₀ diperoleh c ≈ 3 × 10⁸ m/s.',
    labLogFreq: 8.5,
  },
  {
    id: 'A5',
    code: 'A-200b',
    subbab: 'A',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Masuk ke Medium Air',
    prompt:
      'Ketika cahaya merambat dari udara menuju medium air, besaran gelombang manakah yang nilainya tetap tidak berubah?',
    sourceRef: 'Subbab A · hlm. 99',
    hint: 'Di air laju berkurang karena panjang gelombang memendek. Apa yang ditentukan semata oleh sumber getar?',
    options: [
      'Laju rambat (v)',
      'Panjang gelombang (λ)',
      'Frekuensi (f)',
      'Permitivitas medium (ε)',
    ],
    correctIndex: 2,
    explanation:
      'Frekuensi gelombang elektromagnetik ditentukan oleh frekuensi osilasi sumber gelombang sehingga tetap sama. Di air, laju berkurang karena panjang gelombang memendek.',
    labLogFreq: 14.6,
    labMedium: 'water',
  },
  {
    id: 'A6',
    code: 'A-200c',
    subbab: 'A',
    difficulty: 'Menengah',
    points: 200,
    type: 'calc',
    title: 'Rentang Radio FM (88–108 MHz)',
    prompt:
      'Siaran radio FM bekerja pada frekuensi 88 MHz sampai 108 MHz. Tentukan rentang panjang gelombang radio FM di udara!',
    sourceRef: 'Ayo, Cek Pemahaman 5.1 · hlm. 100',
    formula: 'c = λ · f   (c = 3 × 10⁸ m/s)',
    hint: 'Frekuensi tertinggi (108 MHz) menghasilkan panjang gelombang terpendek.',
    calcAnswerLabel: '2,78 m – 3,41 m',
    calcSteps: [
      'λ_min = c / f_maks = (3 × 10⁸) / (108 × 10⁶) ≈ 2,78 m',
      'λ_maks = c / f_min = (3 × 10⁸) / (88 × 10⁶) ≈ 3,41 m',
      'Jadi rentang panjang gelombang FM adalah sekitar 2,78 m hingga 3,41 m.',
    ],
    explanation:
      'Sesuai hubungan terbalik λ = c/f, semakin tinggi frekuensi radio FM maka semakin pendek panjang gelombangnya.',
    labLogFreq: 8.0,
  },
  {
    id: 'A7',
    code: 'A-300',
    subbab: 'A',
    difficulty: 'HOTS',
    points: 300,
    type: 'calc',
    title: 'Panggilan Satelit Bali – Bandung',
    prompt:
      'Komang di Bali menelepon Ridwan di Bandung lewat satelit geostasioner (tinggi 36.000 km). Berapa waktu tempuh sinyalnya?',
    sourceRef: 'Ayo, Cek Pemahaman 5.1 · hlm. 100',
    formula: 't = s_total / c   (c = 3 × 10⁸ m/s)',
    hint: 'Sinyal harus naik ke satelit lalu turun kembali ke bumi (2 × jarak satelit).',
    calcAnswerLabel: '0,24 sekon (240 ms)',
    calcSteps: [
      'Jarak total = 2 × 36.000 km = 72.000 km = 7,2 × 10⁷ m',
      't = s / c = (7,2 × 10⁷ m) / (3 × 10⁸ m/s)',
      't = 0,24 sekon (inilah penyebab jeda tipis pada komunikasi satelit).',
    ],
    explanation:
      'Karena sinyal harus menempuh perjalanan pulang-pergi ke satelit geostasioner sejauh 72.000 km, muncul jeda sekitar 0,24 detik.',
    labLogFreq: 9.8,
  },
  {
    id: 'A8',
    code: 'A-300b',
    subbab: 'A',
    difficulty: 'HOTS',
    points: 300,
    type: 'mcq',
    title: 'Persamaan Sinusoidal Medan Listrik',
    prompt:
      'Sebuah gelombang elektromagnetik memiliki persamaan medan listrik E = 120 sin(6π × 10¹⁴ t − 2π × 10⁶ x) N/C di vakum. Berapakah frekuensi dan panjang gelombangnya?',
    sourceRef: 'Persamaan (5-1) & (5-4) · hlm. 98–99',
    formula: 'E = E_max sin(ωt ± kx) · ω = 2πf · k = 2π/λ',
    hint: 'Bandingkan koefisien t dengan ω = 2πf dan koefisien x dengan k = 2π/λ.',
    options: [
      'f = 3 × 10¹⁴ Hz dan λ = 1,0 μm (Inframerah)',
      'f = 6 × 10¹⁴ Hz dan λ = 500 nm (Cahaya tampak)',
      'f = 3 × 10¹⁴ Hz dan λ = 0,5 μm (Cahaya tampak)',
      'f = 6 × 10¹⁴ Hz dan λ = 2,0 μm (Inframerah)',
    ],
    correctIndex: 0,
    explanation:
      'ω = 2πf = 6π × 10¹⁴ → f = 3 × 10¹⁴ Hz. Lalu λ = c / f = (3×10⁸)/(3×10¹⁴) = 1 × 10⁻⁶ m = 1,0 μm (masuk daerah inframerah).',
    labLogFreq: 14.48,
  },

  // ==========================================================
  // SUBBAB B: SPEKTRUM GELOMBANG ELEKTROMAGNETIK (8 Kartu)
  // ==========================================================
  {
    id: 'B1',
    code: 'B-100',
    subbab: 'B',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Penemu Sinar Inframerah',
    prompt:
      'Siapakah penemu sinar inframerah melalui percobaan prisma dan termometer pada tahun 1800?',
    sourceRef: 'Gambar 5.6 · hlm. 102',
    hint: 'Ia mengukur suhu tepat di luar ujung cahaya merah spektrum prisma.',
    options: [
      'James Clerk Maxwell',
      'William Herschel',
      'Wilhelm Roentgen',
      'Heinrich Hertz',
    ],
    correctIndex: 1,
    explanation:
      'William Herschel menemukan bahwa termometer di luar cahaya merah justru paling panas — bukti adanya radiasi inframerah.',
    labLogFreq: 13.8,
  },
  {
    id: 'B2',
    code: 'B-100b',
    subbab: 'B',
    difficulty: 'Dasar',
    points: 100,
    type: 'truefalse',
    title: 'Energi & Ionisasi Sinar Gamma',
    prompt:
      'Benar atau Salah: Radiasi sinar gamma berbahaya bagi kesehatan karena memiliki energi tinggi yang mampu mengionisasi atom.',
    sourceRef: 'Ayo, Cek Pemahaman 5.2 · hlm. 102',
    hint: 'Bandingkan frekuensi sinar gamma dengan spektrum lain pada Gambar 5.4.',
    correctBoolean: true,
    explanation:
      'Benar. Sinar gamma memiliki frekuensi dan energi tertinggi sehingga tergolong radiasi pengion (ionizing radiation) yang dapat merusak jaringan hidup.',
    labLogFreq: 19.5,
  },
  {
    id: 'B3',
    code: 'B-100c',
    subbab: 'B',
    difficulty: 'Dasar',
    points: 100,
    type: 'truefalse',
    title: 'Urutan Panjang Gelombang Warna',
    prompt:
      'Benar atau Salah: Urutan spektrum cahaya tampak mulai dari panjang gelombang TERBESAR ke terkecil adalah Ungu – Biru – Hijau – Kuning – Jingga – Merah.',
    sourceRef: 'Ayo, Cek Pemahaman 5.2 · hlm. 102',
    hint: 'Cek panjang gelombang warna merah (~700 nm) vs ungu (~400 nm) pada Gambar 5.4.',
    correctBoolean: false,
    explanation:
      'Salah. Urutan tersebut terbalik! Panjang gelombang terbesar adalah Merah (~700–750 nm) hingga terkecil Ungu (~400 nm).',
    labLogFreq: 14.7,
  },
  {
    id: 'B4',
    code: 'B-200',
    subbab: 'B',
    difficulty: 'Menengah',
    points: 200,
    type: 'order',
    title: 'Urutkan 7 Spektrum (f Tertinggi → Terendah)',
    prompt:
      'Susunlah 7 jenis spektrum gelombang elektromagnetik berikut mulai dari FREKUENSI TERTINGGI hingga terendah!',
    sourceRef: 'Rangkuman & Gambar 5.4 · hlm. 100, 112',
    hint: 'Frekuensi tertinggi dimiliki radiasi pengion radioaktif; terendah dipakai siaran radio.',
    orderInstruction: 'Klik kartu secara berurutan dari frekuensi tertinggi (1) ke terendah (7).',
    orderItems: [
      'Sinar Gamma',
      'Sinar X',
      'Sinar Ultraviolet',
      'Cahaya Tampak',
      'Inframerah',
      'Gelombang Mikro',
      'Gelombang Radio',
    ],
    explanation:
      'Sesuai rangkuman Bab 5 hlm. 112, dari frekuensi tertinggi ke terendah: Sinar Gamma → Sinar X → UV → Cahaya Tampak → Inframerah → Gelombang Mikro → Gelombang Radio.',
    labLogFreq: 15.5,
  },
  {
    id: 'B5',
    code: 'B-200b',
    subbab: 'B',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Cahaya Monokromatik vs Polikromatik',
    prompt:
      'Pernyataan manakah yang tepat membedakan cahaya matahari dan sinar merah?',
    sourceRef: 'Subbab B · hlm. 101–102',
    hint: 'Mana yang bisa diuraikan prisma menjadi pelangi?',
    options: [
      'Sinar matahari monokromatik; sinar merah polikromatik',
      'Sinar matahari polikromatik; sinar merah monokromatik',
      'Keduanya sama-sama monokromatik',
      'Keduanya tidak termasuk gelombang elektromagnetik',
    ],
    correctIndex: 1,
    explanation:
      'Sinar matahari adalah cahaya polikromatik yang dapat diuraikan menjadi banyak warna oleh prisma. Cahaya satu warna/satu panjang gelombang seperti sinar merah disebut monokromatik.',
    labLogFreq: 14.65,
  },
  {
    id: 'B6',
    code: 'B-200c',
    subbab: 'B',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Sumber Penghasil Sinar X',
    prompt:
      'Bagaimanakah sinar X dihasilkan secara fisis?',
    sourceRef: 'Subbab B · hlm. 101',
    hint: 'Berbeda dengan sinar gamma yang berasal dari peluruhan inti radioaktif.',
    options: [
      'Peluruhan zat radioaktif dan radiasi kosmik',
      'Perlambatan elektron berkecepatan tinggi secara tiba-tiba dalam tabung ruang hampa',
      'Vibrasi dan rotasi molekul benda bersuhu hangat',
      'Osilasi arus bolak-balik pada antena kawat',
    ],
    correctIndex: 1,
    explanation:
      'Sinar X dihasilkan oleh perlambatan elektron berkecepatan tinggi secara tiba-tiba ketika menumbuk target logam di dalam tabung ruang hampa.',
    labLogFreq: 17.5,
  },
  {
    id: 'B7',
    code: 'B-300',
    subbab: 'B',
    difficulty: 'HOTS',
    points: 300,
    type: 'calc',
    title: 'Diagram Blok A–G & Cahaya 500 nm',
    prompt:
      'Tujuh spektrum digambarkan sebagai blok berurutan [A][B][C][D][E][F][G] dengan D adalah cahaya tampak berpanjang gelombang 500 nm. Tentukan frekuensi cahaya tampak tersebut!',
    sourceRef: 'Asesmen Bab 5 No. 1 · hlm. 112',
    formula: 'f = c / λ   (1 nm = 10⁻⁹ m)',
    hint: 'Konversikan 500 nm menjadi 5 × 10⁻⁷ m terlebih dahulu.',
    calcAnswerLabel: '6 × 10¹⁴ Hz',
    calcSteps: [
      'λ = 500 nm = 500 × 10⁻⁹ m = 5 × 10⁻⁷ m',
      'f = c / λ = (3 × 10⁸ m/s) / (5 × 10⁻⁷ m)',
      'f = 0,6 × 10¹⁵ Hz = 6 × 10¹⁴ Hz (warna hijau–biru).',
    ],
    explanation:
      'Di posisi tengah D (cahaya tampak 400–750 nm), λ = 500 nm tepat berfrekuensi 6 × 10¹⁴ Hz.',
    labLogFreq: 14.78,
  },
  {
    id: 'B8',
    code: 'B-300b',
    subbab: 'B',
    difficulty: 'HOTS',
    points: 300,
    type: 'order',
    title: 'Urutkan Warna Cahaya Tampak (λ Terbesar → Terkecil)',
    prompt:
      'Susun 6 warna cahaya tampak berikut mulai dari panjang gelombang TERBESAR hingga terkecil!',
    sourceRef: 'Tabel 5.1 · hlm. 101',
    hint: 'Merah berada di ujung 700–750 nm, sedangkan ungu di ujung 400 nm.',
    orderInstruction: 'Klik warna mulai dari panjang gelombang terbesar (Merah) ke terkecil (Ungu).',
    orderItems: ['Merah', 'Jingga', 'Kuning', 'Hijau', 'Biru', 'Ungu'],
    explanation:
      'Panjang gelombang cahaya tampak turun dari Merah (~700–750 nm) → Jingga → Kuning → Hijau → Biru → Ungu (~400 nm), sementara frekuensinya justru meningkat.',
    labLogFreq: 14.72,
  },

  // ==========================================================
  // SUBBAB C: ENERGI GELOMBANG ELEKTROMAGNETIK (8 Kartu)
  // ==========================================================
  {
    id: 'C1',
    code: 'C-100',
    subbab: 'C',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Perbandingan Medan E dan B',
    prompt:
      'Untuk gelombang elektromagnetik yang merambat di udara atau ruang hampa, bagaimanakah hubungan antara medan listrik maksimum (E₀) dan medan magnet maksimum (B₀)?',
    sourceRef: 'Persamaan (5-9) · hlm. 104',
    hint: 'Satuannya: (N/C) / Tesla = m/s.',
    options: ['E₀ · B₀ = c', 'E₀ / B₀ = c', 'B₀ / E₀ = c', 'E₀² / B₀ = c'],
    correctIndex: 1,
    explanation:
      'Dari kesetaraan rapat energi listrik dan magnet di ruang hampa diperoleh E₀ / B₀ = c ≈ 3 × 10⁸ m/s.',
    labLogFreq: 14.5,
  },
  {
    id: 'C2',
    code: 'C-100b',
    subbab: 'C',
    difficulty: 'Dasar',
    points: 100,
    type: 'truefalse',
    title: 'Kesetaraan Energi Listrik & Magnet',
    prompt:
      'Benar atau Salah: Ketika gelombang elektromagnetik merambat di ruang hampa, medan listrik dan medan magnetnya membawa jumlah energi yang SAMA tiap satuan volume.',
    sourceRef: 'Persamaan (5-6) · hlm. 103',
    hint: 'Perhatikan mengapa u dapat ditulis sebagai ε₀E² saja atau B²/μ₀ saja.',
    correctBoolean: true,
    explanation:
      'Benar. Di ruang hampa berlaku ½ε₀E² = ½μ₀⁻¹B², sehingga total rapat energinya u = ε₀E² = B²/μ₀.',
    labLogFreq: 14.5,
  },
  {
    id: 'C3',
    code: 'C-100c',
    subbab: 'C',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Satuan Rapat Energi & Intensitas',
    prompt:
      'Pasangan satuan SI yang benar untuk rapat energi gelombang (u) dan intensitas gelombang (S) secara berurutan adalah...',
    sourceRef: 'Subbab C · hlm. 103–104',
    hint: 'Rapat energi = energi/volume; Intensitas = energi/(luas × waktu).',
    options: [
      'Joule/m² dan Watt/m³',
      'Joule/m³ dan Watt/m²',
      'Watt/m² dan Joule/m³',
      'Newton/C dan Tesla',
    ],
    correctIndex: 1,
    explanation:
      'Rapat energi u adalah energi tiap satuan volume (Joule/m³), sedangkan intensitas S adalah daya tiap satuan luas (Watt/m²).',
    labLogFreq: 14.5,
  },
  {
    id: 'C4',
    code: 'C-200',
    subbab: 'C',
    difficulty: 'Menengah',
    points: 200,
    type: 'calc',
    title: 'Menghitung B₀ dari E₀',
    prompt:
      'Sebuah gelombang elektromagnetik di ruang hampa memiliki kuat medan listrik maksimum E₀ = 600 N/C. Tentukan kuat medan magnet maksimum (B₀)!',
    sourceRef: 'Persamaan (5-9) · hlm. 104',
    formula: 'B₀ = E₀ / c',
    hint: 'Bagi 600 dengan 3 × 10⁸ m/s.',
    calcAnswerLabel: '2 × 10⁻⁶ T (2 μT)',
    calcSteps: [
      'E₀ / B₀ = c → B₀ = E₀ / c',
      'B₀ = 600 / (3 × 10⁸)',
      'B₀ = 2 × 10⁻⁶ Tesla = 2 μT.',
    ],
    explanation:
      'Karena c sangat besar (3 × 10⁸ m/s), nilai numerik B₀ dalam Tesla selalu jauh lebih kecil daripada nilai numerik E₀ dalam N/C.',
    labLogFreq: 10.0,
  },
  {
    id: 'C5',
    code: 'C-200b',
    subbab: 'C',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Nilai Efektif (RMS) Medan Listrik',
    prompt:
      'Jika amplitudo medan listrik maksimum E₀ suatu gelombang sinusoidal adalah 150√2 N/C, berapakah medan listrik efektif (E_ef) dan rumus intensitas rata-ratanya?',
    sourceRef: 'Persamaan (5-10) · hlm. 104–105',
    formula: 'E_ef = E₀ / √2   ·   S̄ = E_ef · B_ef / μ₀',
    hint: 'Analogi dengan tegangan bolak-balik pada Bab 4 (V_ef = V_maks / √2).',
    options: [
      'E_ef = 150 N/C dan S̄ = E_ef B_ef / μ₀',
      'E_ef = 300 N/C dan S̄ = E_ef B_ef / 2μ₀',
      'E_ef = 150 N/C dan S̄ = E_ef B_ef · μ₀',
      'E_ef = 75√2 N/C dan S̄ = E₀ B₀ / μ₀',
    ],
    correctIndex: 0,
    explanation:
      'E_ef = E₀/√2 = (150√2)/√2 = 150 N/C. Dan dalam nilai efektif, intensitas rata-rata ditulis S̄ = E_ef · B_ef / μ₀.',
    labLogFreq: 14.4,
  },
  {
    id: 'C6',
    code: 'C-200c',
    subbab: 'C',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Pengaruh Amplitudo terhadap Rapat Energi',
    prompt:
      'Jika kuat medan listrik (E) sebuah gelombang elektromagnetik diperbesar menjadi 2 kali lipat, maka rapat energi total (u) gelombang tersebut menjadi...',
    sourceRef: 'Persamaan (5-7) · hlm. 103',
    formula: 'u = ε₀ · E²',
    hint: 'Perhatikan pangkat pada variabel E dalam persamaan rapat energi.',
    options: ['Tetap sama', '2 kali semula', '4 kali semula', '½ kali semula'],
    correctIndex: 2,
    explanation:
      'Karena u = ε₀E² berbanding lurus dengan kuadrat E, memperbesar E menjadi 2 kali akan membuat rapat energi u menjadi 2² = 4 kali semula.',
    labLogFreq: 14.6,
  },
  {
    id: 'C7',
    code: 'C-300',
    subbab: 'C',
    difficulty: 'HOTS',
    points: 300,
    type: 'calc',
    title: 'Radiasi Matahari di Atas Atmosfer',
    prompt:
      'Intensitas radiasi sinar matahari di atas atmosfer bumi sekitar S̄ = 1350 W/m². Asumsikan gelombang tunggal, hitung kuat medan listrik maksimum (E₀) dan medan magnet maksimum (B₀)!',
    sourceRef: 'Ayo, Cek Pemahaman 5.3 · hlm. 105',
    formula: 'S̄ = ½ c ε₀ E₀²   ·   B₀ = E₀ / c',
    hint: 'Gunakan c = 3×10⁸ m/s dan ε₀ = 8,85×10⁻¹² C²/Nm². Nilai ½cε₀ ≈ 1,3275×10⁻³.',
    calcAnswerLabel: 'E₀ ≈ 1008 N/C · B₀ ≈ 3,36 × 10⁻⁶ T',
    calcSteps: [
      'E₀² = 2 S̄ / (c ε₀) = 2700 / (3×10⁸ × 8,85×10⁻¹²) ≈ 1,017 × 10⁶',
      'E₀ = √(1,017 × 10⁶) ≈ 1008 N/C (≈ 1,01 × 10³ N/C)',
      'B₀ = E₀ / c ≈ 1008 / (3 × 10⁸) ≈ 3,36 × 10⁻⁶ T.',
    ],
    explanation:
      'Konstanta surya 1350 W/m² menghasilkan medan listrik puncak sedikit di atas 1.000 N/C dan medan magnet puncak sekitar 3,36 μT.',
    labLogFreq: 14.7,
  },
  {
    id: 'C8',
    code: 'C-300b',
    subbab: 'C',
    difficulty: 'HOTS',
    points: 300,
    type: 'calc',
    title: 'Energi Ponsel Melewati Jendela',
    prompt:
      'Sinyal panggilan ponsel memiliki B_ef = 2 × 10⁻¹⁰ T dan melewati jendela terbuka seluas 0,20 m² secara tegak lurus selama 45 detik. Berapa total energi yang dibawa gelombang tersebut?',
    sourceRef: 'Asesmen Bab 5 No. 4 · hlm. 113',
    formula: 'S̄ = (c / μ₀) B_ef²   ·   W = S̄ · A · t',
    hint: 'Hitung dulu intensitas rata-rata S̄, lalu kalikan dengan luas A = 0,20 m² dan waktu t = 45 s.',
    calcAnswerLabel: 'W ≈ 8,59 × 10⁻⁵ Joule (85,9 μJ)',
    calcSteps: [
      'S̄ = (3×10⁸ / 4π×10⁻⁷) × (2×10⁻¹⁰)² ≈ 9,55 × 10⁻⁶ W/m²',
      'A × t = 0,20 m² × 45 s = 9 m²·s',
      'W = S̄ × A × t ≈ 9,55 × 10⁻⁶ × 9 ≈ 8,59 × 10⁻⁵ J.',
    ],
    explanation:
      'Meskipun sangat kecil dibandingkan energi listrik rumah tangga (~86 μJ), energi ini sudah lebih dari cukup untuk dideteksi antena telepon seluler.',
    labLogFreq: 9.25,
  },

  // ==========================================================
  // SUBBAB D: PEMANFAATAN & DAMPAK GEM (8 Kartu)
  // ==========================================================
  {
    id: 'D1',
    code: 'D-100',
    subbab: 'D',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Prinsip Kerja Termometer Tembak',
    prompt:
      'Termometer inframerah tanpa sentuh menangkap radiasi panas tubuh memakai sensor khusus. Apa nama sensornya?',
    sourceRef: 'Gambar 5.9 · hlm. 107',
    hint: 'Lihat label di tengah diagram termometer inframerah pada halaman 107.',
    options: ['Transistor FET', 'Thermopile', 'Solenoida', 'Kapasitor variabel'],
    correctIndex: 1,
    explanation:
      'Setiap objek bersuhu di atas 0 K memancarkan radiasi inframerah. Lensa mengumpulkan radiasi tersebut menuju sensor thermopile untuk ditampilkan sebagai angka suhu.',
    labLogFreq: 13.5,
  },
  {
    id: 'D2',
    code: 'D-100b',
    subbab: 'D',
    difficulty: 'Dasar',
    points: 100,
    type: 'truefalse',
    title: 'Gelombang Mikro di Telekomunikasi',
    prompt:
      'Benar atau Salah: Gelombang mikro tidak dapat digunakan pada bidang telekomunikasi.',
    sourceRef: 'Ayo, Cek Pemahaman 5.2 · hlm. 102, 108',
    hint: 'Cek aplikasi telepon seluler dan radar di Subbab D.5.',
    correctBoolean: false,
    explanation:
      'Salah. Gelombang mikro justru sangat penting dalam telekomunikasi (telepon seluler 450–1800 MHz, radar, komunikasi satelit) selain microwave oven.',
    labLogFreq: 10.0,
  },
  {
    id: 'D3',
    code: 'D-100c',
    subbab: 'D',
    difficulty: 'Dasar',
    points: 100,
    type: 'mcq',
    title: 'Radioterapi Sinar Gamma vs Rontgen Sinar X',
    prompt:
      'Manakah pasangan manfaat medis yang paling tepat untuk Sinar Gamma dan Sinar X?',
    sourceRef: 'Subbab D.1 · hlm. 105–106',
    hint: 'Sinar berenergi lebih tinggi digunakan untuk mematikan sel kanker.',
    options: [
      'Gamma: terapi vitamin D · Sinar X: remote control',
      'Gamma: membunuh sel kanker & sterilisasi alat · Sinar X: pencitraan tulang/jaringan',
      'Gamma: pencitraan tulang · Sinar X: terapi batu ginjal',
      'Gamma: mengukur suhu tubuh · Sinar X: pemanas makanan',
    ],
    correctIndex: 1,
    explanation:
      'Sinar gamma berenergi tinggi dimanfaatkan untuk membunuh sel kanker dan sterilisasi alat medis. Sinar X diserap lebih kuat oleh tulang padat sehingga ideal untuk pencitraan (rontgen).',
    labLogFreq: 18.2,
  },
  {
    id: 'D4',
    code: 'D-200',
    subbab: 'D',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'UV-A vs UV-B dari Matahari',
    prompt:
      'Mengapa sinar ultraviolet perlu disikapi seimbang? Pasangan rentang dan efek yang benar adalah...',
    sourceRef: 'Subbab D.2 · hlm. 106',
    hint: 'Salah satu membantu pembentukan vitamin D, yang lebih pendek berisiko merusak DNA sel kulit.',
    options: [
      'UV-A (320–400 nm) membantu pembentukan vitamin D; UV-B (280–320 nm) berisiko merusak sel & kanker kulit',
      'UV-A (280–320 nm) penyebab katarak; UV-B (320–400 nm) aman untuk semua sel',
      'UV-A tidak bisa menembus kaca dan tidak bermanfaat sama sekali',
      'UV-B hanya dipancarkan oleh lampu LED biasa',
    ],
    correctIndex: 0,
    explanation:
      'UV-A (320–400 nm) bermanfaat untuk pembentukan vitamin D, sedangkan UV-B (280–320 nm) berenergi lebih besar sehingga paparan berlebih dapat merusak sel dan memicu kanker kulit.',
    labLogFreq: 15.0,
  },
  {
    id: 'D5',
    code: 'D-200b',
    subbab: 'D',
    difficulty: 'Menengah',
    points: 200,
    type: 'mcq',
    title: 'Kelebihan Teleskop Radio',
    prompt:
      'Apa keunggulan utama teleskop radio (dipelopori Grote Reber, 1957) dibandingkan teleskop optik biasa?',
    sourceRef: 'Subbab D.6 & 5.4 · hlm. 109–110',
    hint: 'Teleskop optik mudah terganggu oleh awan gas dan debu antariksa.',
    options: [
      'Hanya dapat bekerja pada siang hari cerah',
      'Dapat mengamati benda langit yang terhalang awan gas, debu, atau nebula',
      'Ukurannya selalu lebih kecil dari lensa kamera',
      'Menghasilkan warna pelangi langsung tanpa komputer',
    ],
    correctIndex: 1,
    explanation:
      'Gelombang radio mampu menembus awan gas, debu, dan nebula antariksa yang menghalangi cahaya tampak pada teleskop optik.',
    labLogFreq: 7.5,
  },
  {
    id: 'D6',
    code: 'D-200c',
    subbab: 'D',
    difficulty: 'Menengah',
    points: 200,
    type: 'calc',
    title: 'Radar Pendeteksi Pesawat',
    prompt:
      'Sebuah antena radar memancarkan gelombang mikro ke pesawat dan menerima kembali sinyal pantulannya setelah selang waktu 2 × 10⁻⁴ sekon. Berapa jarak pesawat dari radar?',
    sourceRef: 'Ayo, Cek Pemahaman 5.4 · hlm. 110',
    formula: 's = ½ · v · t   (v = 3 × 10⁸ m/s)',
    hint: 'Jangan lupa faktor ½ karena t adalah waktu pulang-pergi.',
    calcAnswerLabel: '30.000 m (30 km)',
    calcSteps: [
      's = ½ × v × t',
      's = ½ × (3 × 10⁸ m/s) × (2 × 10⁻⁴ s)',
      's = 3 × 10⁴ m = 30 km.',
    ],
    explanation:
      'Tanda setengah (½) pada persamaan radar dipakai karena gelombang menempuh dua kali jarak (dipancarkan lalu dipantulkan kembali).',
    labLogFreq: 10.2,
  },
  {
    id: 'D7',
    code: 'D-300',
    subbab: 'D',
    difficulty: 'HOTS',
    points: 300,
    type: 'mcq',
    title: 'Mekanisme Efek Rumah Kaca',
    prompt:
      'Radiasi matahari didominasi cahaya tampak (43%) dan inframerah (49–50%). Bagaimana gas rumah kaca (CO₂, H₂O, CH₄) menyebabkan pemanasan global?',
    sourceRef: 'Aktivitas 5.5 Literasi · hlm. 110–111',
    hint: 'Gas rumah kaca menahan gelombang yang dipancarkan KEMBALI oleh permukaan bumi.',
    options: [
      'Memantulkan seluruh cahaya tampak ke luar angkasa sejak di atmosfer atas',
      'Cahaya tampak memanaskan bumi, lalu radiasi inframerah yang dipancarkan bumi dipantulkan kembali oleh gas rumah kaca',
      'Mengubah gelombang radio komunikasi menjadi sinar gamma di troposfer',
      'Menyerap sinar X agar tidak sampai ke permukaan laut',
    ],
    correctIndex: 1,
    explanation:
      'Cahaya tampak paling dominan diteruskan dan memanaskan permukaan bumi. Bumi kemudian memancarkan inframerah; gas rumah kaca memantulkannya kembali sehingga suhu bumi naik.',
    labLogFreq: 13.7,
  },
  {
    id: 'D8',
    code: 'D-300b',
    subbab: 'D',
    difficulty: 'HOTS',
    points: 300,
    type: 'calc',
    title: 'Waktu Tempuh Sinyal Radar Bandara',
    prompt:
      'Antena radar di bandara mendeteksi pesawat pada jarak 20 km. Tentukan waktu yang dibutuhkan sinyal gelombang elektromagnetik sejak dipancarkan SAMPAI MENGENAI pesawat (satu arah)!',
    sourceRef: 'Asesmen Bab 5 No. 3 · hlm. 113',
    formula: 't = s / c   (satu arah: tanpa faktor 2)',
    hint: 'Perhatikan kalimat soal: "sampai mengenai pesawat", bukan sampai kembali ke radar.',
    calcAnswerLabel: '6,67 × 10⁻⁵ s (66,7 μs)',
    calcSteps: [
      's = 20 km = 20.000 m = 2 × 10⁴ m',
      't = s / c = (2 × 10⁴ m) / (3 × 10⁸ m/s)',
      't ≈ 6,67 × 10⁻⁵ s (sebagai pembanding, waktu pulang-pergi = 1,33 × 10⁻⁴ s).',
    ],
    explanation:
      'Membaca soal dengan teliti sangat penting: waktu sampai mengenai pesawat adalah waktu satu arah (s/c ≈ 66,7 mikrodetik).',
    labLogFreq: 10.1,
  },
];

export function buildGameDeck(cardsPerCategory: 2 | 3 | 4): PhysicsCard[] {
  const result: PhysicsCard[] = [];
  for (const subbab of SUBBAB_ORDER) {
    const group = ALL_CARDS.filter((c) => c.subbab === subbab);
    // Ensure a balanced mix of Dasar, Menengah, and HOTS
    const dasar = group.filter((c) => c.difficulty === 'Dasar');
    const menengah = group.filter((c) => c.difficulty === 'Menengah');
    const hots = group.filter((c) => c.difficulty === 'HOTS');
    let chosen: PhysicsCard[] = [];
    if (cardsPerCategory === 2) {
      chosen = [dasar[0], hots[0]].filter(Boolean);
    } else if (cardsPerCategory === 3) {
      chosen = [dasar[0], menengah[0], hots[0]].filter(Boolean);
    } else {
      chosen = [dasar[0], menengah[0], menengah[1] ?? dasar[1], hots[0]].filter(Boolean);
    }
    // Sort by points ascending inside each column
    chosen.sort((a, b) => a.points - b.points);
    result.push(...chosen);
  }
  return result;
}
