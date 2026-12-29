import { ArrowLeft, Calendar, CheckSquare, Sparkles, Wrench } from 'lucide-react';

interface PrProjekViewProps {
  onBackToStart: () => void;
  onBackToGame: () => void;
}

const HOMEWORK_ITEMS = [
  {
    num: 1,
    title: 'Observasi Rumah (Sadar Teknologi)',
    desc: 'Catat 5 alat elektronik di rumahmu yang memanfaatkan gelombang elektromagnetik. Tuliskan jenis gelombangnya dan 1 tips pemakaian aman.',
  },
  {
    num: 2,
    title: 'Hitungan Singkat (c = λ · f)',
    desc: 'Sinyal Wi-Fi rumah bekerja pada frekuensi 2,4 GHz (2,4 × 10⁹ Hz). Tentukan panjang gelombangnya di udara dalam satuan sentimeter!',
  },
  {
    num: 3,
    title: 'Literasi Lingkungan',
    desc: 'Jelaskan dalam 3 kalimat sederhana mengapa penumpukan CO₂ memerangkap radiasi inframerah Bumi dan apa 1 solusi yang bisa kamu lakukan.',
  },
];

const PROJECT_OPTIONS = [
  {
    name: 'Spektroskop CD Mini',
    subbab: 'Subbab B · Cahaya Tampak',
    budget: '± Rp0 – Rp5.000',
    materials: 'Kardus bekas, potongan CD bekas, lakban/selotip hitam, gunting.',
    goal: 'Menguraikan cahaya lampu LED, lampu neon, dan cahaya Matahari (bukan menatap langsung!) untuk membandingkan spektrum warnanya.',
  },
  {
    name: 'Detektor Sinar Inframerah',
    subbab: 'Subbab D · Inframerah',
    budget: '± Rp0 – Rp5.000',
    materials: 'Remote TV bekas, kamera HP, plastik bening, plastik warna, kertas HVS, alumunium foil.',
    goal: 'Membuktikan cahaya inframerah tak tampak dengan kamera HP, lalu menguji bahan mana yang mampu menembus atau memblokir sinyal remote.',
  },
  {
    name: 'Mini Efek Rumah Kaca',
    subbab: 'Subbab D · Pemanasan Global',
    budget: '± Rp5.000 – Rp15.000',
    materials: '2 botol plastik bekas, kantong plastik bening/tutup, kertas hitam, termometer sederhana.',
    goal: 'Membandingkan kenaikan suhu botol terbuka dan botol tertutup di bawah sinar matahari selama 30 menit untuk memodelkan peran gas rumah kaca.',
  },
];

const TIMELINE = [
  {
    week: 'Minggu 1',
    focus: 'Pilih Tema & Rancang',
    detail: 'Bentuk kelompok 4–5 siswa, pilih 1 tema projek, kumpulkan barang bekas dari rumah, dan tulis hipotesis singkat.',
  },
  {
    week: 'Minggu 2',
    focus: 'Perakitan Alat',
    detail: 'Buat alat peraga sesuai rancangan. Dokumentasikan proses pembuatan dengan 3–4 foto menggunakan HP.',
  },
  {
    week: 'Minggu 3',
    focus: 'Uji Coba & Data',
    detail: 'Lakukan percobaan minimal 3 kali pengamatan. Catat hasil dalam tabel atau perbandingan visual sederhana.',
  },
  {
    week: 'Minggu 4',
    focus: 'Poster & Presentasi',
    detail: 'Susun laporan 1 halaman / poster digital (atau karton), lalu presentasikan 5 menit di depan kelas beserta refleksi tim.',
  },
];

const RUBRIC = [
  { aspect: 'Ketepatan Konsep Fisika Bab 5', weight: '30%' },
  { aspect: 'Kreativitas & Hemat Biaya (< Rp15.000)', weight: '25%' },
  { aspect: 'Bukti Uji Coba & Pengamatan Nyata', weight: '25%' },
  { aspect: 'Kejelasan Presentasi & Kerja Sama Tim', weight: '20%' },
];

export function PrProjekView({ onBackToStart, onBackToGame }: PrProjekViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-8">
      {/* Stage Breadcrumb */}
      <div className="space-y-1">
        <p className="text-xs font-medium text-slate-500">
          1. Pendahuluan → 2. Inti → 3. Icebreaking → 4. Turnamen → 5. Penutupan → <strong className="text-slate-900">PR & Projek 1 Bulan</strong>
        </p>
        <h1
          className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Pekerjaan Rumah & Projek 1 Bulan Low Budget
        </h1>
        <p className="text-sm text-slate-600">
          Menguatkan pemahaman lewat pengamatan nyata di rumah dan eksperimen sederhana dari barang bekas.
        </p>
      </div>

      {/* Pekerjaan Rumah (PR) */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-slate-800" />
          <h2
            className="text-xl font-bold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Pekerjaan Rumah (Dikumpulkan Pertemuan Berikutnya)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HOMEWORK_ITEMS.map((item) => (
            <div key={item.num} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="text-xs font-mono font-bold text-slate-500">Tugas {item.num}</div>
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projek 1 Bulan Low Budget */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-slate-800" />
              <h2
                className="text-xl font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Projek Kelompok 1 Bulan (Budget Maks. Rp15.000)
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Setiap kelompok (4–5 siswa) memilih <strong>1 dari 3 tema</strong> alat peraga berikut menggunakan barang bekas yang mudah ditemukan di rumah.
            </p>
          </div>
          <div className="text-xs font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
            Durasi: 4 Minggu
          </div>
        </div>

        {/* 3 Theme Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROJECT_OPTIONS.map((opt) => (
            <div
              key={opt.name}
              className="rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-500">{opt.subbab}</div>
                <h3 className="text-base font-bold text-slate-900">{opt.name}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{opt.goal}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 space-y-1 text-xs">
                <p className="text-slate-600">
                  <strong className="text-slate-800">Bahan:</strong> {opt.materials}
                </p>
                <p className="font-mono font-semibold text-emerald-700">
                  Estimasi biaya: {opt.budget}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4-Week Timeline */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Calendar className="w-4 h-4 text-slate-700" />
            <span>Linimasa Pengerjaan (4 Minggu)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TIMELINE.map((t) => (
              <div key={t.week} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-mono text-xs font-bold text-sky-700">{t.week}</div>
                <div className="text-sm font-bold text-slate-900">{t.focus}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Simple Rubric */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Sparkles className="w-4 h-4 text-slate-700" />
            <span>Kriteria Penilaian Sederhana</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {RUBRIC.map((r) => (
              <div
                key={r.aspect}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-slate-200 text-sm"
              >
                <span className="text-slate-800">{r.aspect}</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">{r.weight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToStart}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Pendahuluan
        </button>
        <button
          type="button"
          onClick={onBackToGame}
          className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
        >
          Buka Meja Game Kartu
        </button>
      </div>
    </div>
  );
}
