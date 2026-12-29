import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  RotateCcw,
} from 'lucide-react';

interface SlideData {
  title: string;
  subtitle: string;
  bullets: string[];
  highlight?: string;
  teacherNote: string;
  showSpectrumStrip?: boolean;
}

const SUMMARY_SLIDES: SlideData[] = [
  {
    title: 'Apa Itu Gelombang Elektromagnetik?',
    subtitle: 'Kesimpulan 1 dari 6 · Sifat Dasar',
    bullets: [
      'Terbentuk dari perubahan medan listrik (E) dan medan magnet (B) yang saling tegak lurus (Maxwell, 1865).',
      'Merupakan gelombang transversal dan TIDAK memerlukan medium untuk merambat.',
      'Di ruang hampa bergerak dengan laju cahaya c ≈ 3 × 10⁸ m/s.',
    ],
    highlight: 'Saat masuk air/kaca: laju (v) & panjang gelombang (λ) mengecil, frekuensi (f) tetap.',
    teacherNote: 'Tanyakan ulang kepada 1 siswa: mengapa cahaya Matahari bisa sampai ke Bumi padahal luar angkasa hampa?',
  },
  {
    title: '7 Urutan Spektrum Elektromagnetik',
    subtitle: 'Kesimpulan 2 dari 6 · Dari Energi Tertinggi ke Terendah',
    bullets: [
      'Frekuensi & energi TERTINGGI → Sinar Gamma, Sinar X, Sinar UV.',
      'Di tengah → Cahaya Tampak (Ungu 400 nm hingga Merah 750 nm).',
      'Panjang gelombang TERPANJANG → Inframerah, Gelombang Mikro, Gelombang Radio.',
    ],
    highlight: 'Urutan cepat: Gamma → X → UV → Tampak → IR → Mikro → Radio',
    teacherNote: 'Minta seluruh kelas mengucapkan urutan spektrum bersama-sama dari kiri ke kanan, lalu terbalik.',
    showSpectrumStrip: true,
  },
  {
    title: '3 Rumus Ringkas yang Wajib Ingat',
    subtitle: 'Kesimpulan 3 dari 6 · Hubungan Besaran',
    bullets: [
      'Cepat rambat:  c = λ · f   (c = 3 × 10⁸ m/s)',
      'Perbandingan medan:  E₀ / B₀ = c   (intensitas S̄ = ½ c ε₀ E₀²)',
      'Jarak pantulan radar:  s = ½ · v · t   (pulang-pergi)',
    ],
    highlight: 'Kunci hitung: samakan satuan ke meter (1 nm = 10⁻⁹ m, 1 km = 10³ m).',
    teacherNote: 'Tekankan perbedaan soal waktu satu arah (s/c) dan waktu pantul radar pulang-pergi (½·v·t).',
  },
  {
    title: 'Manfaat & Kewaspadaan Sehari-hari',
    subtitle: 'Kesimpulan 4 dari 6 · Aplikasi Nyata',
    bullets: [
      'Radio & Mikro: Siaran FM, telepon seluler, radar, dan oven microwave.',
      'Inframerah & Tampak: Remote TV, termometer tembak, laser medis.',
      'UV, Sinar X & Gamma: Vitamin D (UV-A), rontgen tulang, terapi kanker.',
    ],
    highlight: 'Waspada radiasi pengion: paparan berlebih UV-B, Sinar X, dan Gamma dapat merusak sel.',
    teacherNote: 'Hubungkan kembali dengan video apersepsi di awal kelas.',
  },
  {
    title: 'Dampak pada Iklim: Efek Rumah Kaca',
    subtitle: 'Kesimpulan 5 dari 6 · Literasi Lingkungan',
    bullets: [
      'Energi Matahari didominasi cahaya tampak (43%) dan inframerah (49–50%).',
      'Cahaya tampak memanaskan Bumi, lalu Bumi memancarkan kembali inframerah.',
      'Gas rumah kaca berlebih (CO₂, CH₄) memantulkan balik inframerah sehingga suhu Bumi naik.',
    ],
    highlight: 'Tindakan nyata: hemat listrik, kurangi emisi kendaraan, perbanyak ruang hijau.',
    teacherNote: 'Ajak siswa menyebut 1 kebiasaan kecil di sekolah untuk menekan jejak karbon.',
  },
  {
    title: 'Refleksi Pembelajaran Mendalam',
    subtitle: 'Kesimpulan 6 dari 6 · Cek Diri Bersama',
    bullets: [
      'Hal baru apa yang paling menarik dari permainan kartu hari ini?',
      'Konsep mana yang masih membingungkan: urutan spektrum, rumus, atau aplikasi?',
      'Satu langkah sederhana apa yang akan kamu lakukan agar lebih bijak menggunakan gawai & energi?',
    ],
    highlight: 'Selesai berdiskusi, lanjutkan dengan Asesmen Cepat di bawah.',
    teacherNote: 'Beri waktu 1 menit untuk refleksi lisan dari 2–3 perwakilan tim.',
  },
];

const QUICK_QUIZ = [
  {
    q: 'Gelombang elektromagnetik yang memiliki frekuensi dan energi paling tinggi adalah...',
    opts: ['Gelombang radio', 'Inframerah', 'Sinar ultraviolet', 'Sinar gamma'],
    correct: 3,
    explain: 'Sinar gamma berada di ujung frekuensi tertinggi sehingga bersifat pengion.',
  },
  {
    q: 'Saat gelombang cahaya berpindah dari udara ke air, besaran yang TETAP adalah...',
    opts: ['Frekuensi (f)', 'Laju rambat (v)', 'Panjang gelombang (λ)', 'Energi per satuan panjang'],
    correct: 0,
    explain: 'Frekuensi ditentukan oleh sumber gelombang sehingga nilainya tetap.',
  },
  {
    q: 'Alat yang memanfaatkan sensor inframerah (thermopile) untuk mengukur suhu tanpa sentuhan adalah...',
    opts: ['Foto rontgen', 'Termometer tembak', 'Teleskop radio', 'Oven microwave'],
    correct: 1,
    explain: 'Termometer tembak menangkap radiasi inframerah yang dipancarkan tubuh bersuhu > 0 K.',
  },
  {
    q: 'Warna cahaya tampak dengan panjang gelombang paling panjang adalah...',
    opts: ['Ungu', 'Biru', 'Hijau', 'Merah'],
    correct: 3,
    explain: 'Panjang gelombang merah sekitar 700–750 nm, paling besar di antara cahaya tampak.',
  },
  {
    q: 'Gelombang elektromagnetik dapat merambat di ruang angkasa hampa karena...',
    opts: [
      'Termasuk gelombang mekanik',
      'Tidak memerlukan medium perambatan',
      'Kecepatannya sangat kecil',
      'Hanya terdiri dari medan listrik saja',
    ],
    correct: 1,
    explain: 'Osilasi E dan B saling membangkitkan tanpa membutuhkan partikel medium.',
  },
];

const PRACTICE_PROBLEMS = [
  {
    title: 'Latihan 1 · Panjang Gelombang Radio FM',
    problem:
      'Sebuah stasiun radio FM mengudara pada frekuensi 100 MHz. Hitung panjang gelombang sinyalnya di udara (c = 3 × 10⁸ m/s)!',
    steps: [
      'f = 100 MHz = 1 × 10⁸ Hz',
      'λ = c / f = (3 × 10⁸) / (1 × 10⁸) = 3 meter.',
    ],
  },
  {
    title: 'Latihan 2 · Jarak Pesawat dengan Radar',
    problem:
      'Radar menerima pantulan gelombang mikro dari sebuah pesawat setelah selang waktu 4 × 10⁻⁴ sekon. Berapa jarak pesawat tersebut?',
    steps: [
      's = ½ · v · t = ½ × (3 × 10⁸ m/s) × (4 × 10⁻⁴ s)',
      's = 6 × 10⁴ m = 60 km.',
    ],
  },
  {
    title: 'Latihan 3 · Medan Magnet dari Medan Listrik',
    problem:
      'Kuat medan listrik maksimum sebuah gelombang di vakum adalah E₀ = 900 N/C. Tentukan nilai medan magnet maksimumnya (B₀)!',
    steps: [
      'E₀ / B₀ = c → B₀ = E₀ / c',
      'B₀ = 900 / (3 × 10⁸) = 3 × 10⁻⁶ Tesla (3 μT).',
    ],
  },
];

const SPECTRUM_STRIP = [
  { label: 'Gamma', color: '#f43f5e' },
  { label: 'Sinar X', color: '#a78bfa' },
  { label: 'UV', color: '#818cf8' },
  { label: 'Tampak', color: '#22c55e' },
  { label: 'IR', color: '#f97316' },
  { label: 'Mikro', color: '#14b8a6' },
  { label: 'Radio', color: '#38bdf8' },
];

interface PenutupanViewProps {
  onGoToPr: () => void;
}

export function PenutupanView({ onGoToPr }: PenutupanViewProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [showNote, setShowNote] = useState(false);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [openPractice, setOpenPractice] = useState<Record<number, boolean>>({});

  const slide = SUMMARY_SLIDES[slideIdx];
  const answeredCount = Object.keys(answers).length;
  const quizScore = QUICK_QUIZ.reduce(
    (sum, item, idx) => (answers[idx] === item.correct ? sum + 20 : sum),
    0
  );

  // Keyboard navigation for slides
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setSlideIdx((i) => Math.min(SUMMARY_SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-10">
      {/* Stage Breadcrumb */}
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-500">
          1. Pendahuluan → 2. Inti (Eksperimen) → 3. Icebreaking → 4. Turnamen Kartu → <strong className="text-slate-900">5. Penutupan</strong>
        </p>
        <h1
          className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Penutupan: PPT Kesimpulan, Asesmen & Latihan
        </h1>
      </div>

      {/* PPT Singkat Slide Deck */}
      <section aria-label="Slide kesimpulan singkat" className="space-y-3">
        <div className="bg-slate-900 text-white rounded-2xl p-7 sm:p-10 min-h-[340px] flex flex-col justify-between gap-6 shadow-md">
          <div className="flex items-center justify-between gap-4 text-xs font-mono text-slate-300">
            <span>{slide.subtitle}</span>
            <span className="tabular-nums">
              Slide {slideIdx + 1} / {SUMMARY_SLIDES.length}
            </span>
          </div>

          <div className="space-y-5 my-auto">
            <h2
              className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {slide.title}
            </h2>

            {slide.showSpectrumStrip && (
              <div className="grid grid-cols-7 gap-1.5 pt-1 max-w-2xl">
                {SPECTRUM_STRIP.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="h-3 rounded-sm" style={{ backgroundColor: s.color }} />
                    <span className="block text-[11px] font-semibold text-slate-200 mt-1">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <ul className="space-y-2.5 text-base sm:text-lg text-slate-100 leading-relaxed max-w-3xl list-disc list-inside">
              {slide.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            {slide.highlight && (
              <div className="inline-block font-mono text-xs sm:text-sm bg-white/10 border border-white/20 text-sky-100 px-4 py-2 rounded-lg">
                {slide.highlight}
              </div>
            )}
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => setShowNote((v) => !v)}
              className="text-xs font-medium text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {showNote ? 'Sembunyikan catatan guru' : 'Lihat catatan guru'}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={slideIdx === 0}
                onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Sebelumnya
              </button>
              <button
                type="button"
                disabled={slideIdx === SUMMARY_SLIDES.length - 1}
                onClick={() => setSlideIdx((i) => Math.min(SUMMARY_SLIDES.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white text-slate-900 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                Selanjutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide quick selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            {SUMMARY_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Buka slide ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === slideIdx ? 'w-7 bg-slate-900' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
          <span>Gunakan tombol panah ← / → di papan ketik untuk pindah slide.</span>
        </div>

        {showNote && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
            <strong>Catatan Guru: </strong>
            {slide.teacherNote}
          </div>
        )}
      </section>

      {/* Asesmen Cepat (5 Soal) */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              className="text-xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Asesmen Formatif Cepat (5 Soal)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Jawab bersama atau minta perwakilan siswa memilih jawaban.
            </p>
          </div>
          {quizSubmitted && (
            <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
              Nilai: {quizScore} / 100
            </div>
          )}
        </div>

        <div className="divide-y divide-slate-100">
          {QUICK_QUIZ.map((item, qIdx) => {
            const picked = answers[qIdx];
            return (
              <div key={qIdx} className="py-4 space-y-3">
                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  {qIdx + 1}. {item.q}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.opts.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isCorrect = oIdx === item.correct;
                    let cls =
                      'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-400';
                    if (quizSubmitted) {
                      if (isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                      else if (isPicked) cls = 'bg-red-50 border-red-400 text-red-950';
                      else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                    } else if (isPicked) {
                      cls = 'bg-slate-900 border-slate-900 text-white';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </span>
                        {quizSubmitted && isCorrect && (
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="text-xs text-slate-600">
                    <strong>Pembahasan:</strong> {item.explain}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {!quizSubmitted ? (
            <button
              type="button"
              disabled={answeredCount < QUICK_QUIZ.length}
              onClick={() => setQuizSubmitted(true)}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Periksa Nilai ({answeredCount}/{QUICK_QUIZ.length})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setQuizSubmitted(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Asesmen
            </button>
          )}
        </div>
      </section>

      {/* Latihan Soal Uraian Singkat */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-4">
        <div>
          <h2
            className="text-xl font-bold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Latihan Soal Uraian (Pembahasan Bersama)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Klik tombol untuk menampilkan langkah penyelesaian di papan proyektor.
          </p>
        </div>

        <div className="space-y-3">
          {PRACTICE_PROBLEMS.map((p, idx) => {
            const isOpen = Boolean(openPractice[idx]);
            return (
              <div key={p.title} className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-2xl">
                    <h3 className="text-sm font-bold text-slate-900">{p.title}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{p.problem}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPractice((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isOpen ? 'Tutup' : 'Pembahasan'}
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {isOpen && (
                  <div className="pt-2 border-t border-slate-100 font-mono text-xs sm:text-sm text-emerald-900 space-y-1">
                    {p.steps.map((s, si) => (
                      <div key={si}>
                        {si + 1}. {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Transition CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Tutup pertemuan dengan tugas pengamatan rumah dan projek kelompok 1 bulan.
        </p>
        <button
          type="button"
          onClick={onGoToPr}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
        >
          Lanjut ke PR & Projek 1 Bulan
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
