import { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  FlaskConical,
  Play,
  Radio,
  ShieldAlert,
  Sun,
} from 'lucide-react';

interface EverydayPhenomenon {
  id: string;
  shortLabel: string;
  question: string;
  title: string;
  channel: string;
  context: string;
  everydayHint: string;
  url: string;
  icon: typeof Radio;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

const APERSEPSI_PHENOMENA: EverydayPhenomenon[] = [
  {
    id: '1JZG9x_VOwA',
    shortLabel: '1. HP & Wi-Fi',
    question:
      'Saat menelepon atau membuka Wi-Fi, adakah kabel yang menghubungkan HP ke menara? Bagaimana sinyalnya sampai?',
    title: 'How does your mobile phone work? | ICT #1',
    channel: 'Learn Engineering',
    context: 'Pengamatan sehari-hari: menelepon & memakai Wi-Fi',
    everydayHint:
      'Perhatikan saat ponselmu terputus dari kabel apa pun, namun suara dan pesan tetap sampai dalam hitungan detik.',
    url: 'https://www.youtube.com/watch?v=1JZG9x_VOwA',
    icon: Radio,
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
  },
  {
    id: 'Z-UO-RZBQ3U',
    shortLabel: '2. Cahaya Matahari',
    question:
      'Mengapa sinar cahaya Matahari dapat menembus ruang angkasa yang hampa menuju Bumi?',
    title: 'Sunlight is way older than you think',
    channel: 'TED-Ed (Sten Odenwald)',
    context: 'Pengamatan sehari-hari: terangnya siang & hangatnya Matahari',
    everydayHint:
      'Bandingkan dengan suara: astronaut di luar angkasa tidak bisa mendengar bunyi tanpa radio, tetapi cahaya tetap sampai ke Bumi.',
    url: 'https://www.youtube.com/watch?v=Z-UO-RZBQ3U',
    icon: Sun,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
  },
  {
    id: 'zI2vRwFKnHQ',
    shortLabel: '3. Radio vs Sinar X',
    question:
      'Menurut kalian, mana yang lebih berbahaya bagi sel tubuh: sinyal radio atau sinar X? Mengapa?',
    title: 'Is radiation dangerous?',
    channel: 'TED-Ed (Matt Anticole)',
    context: 'Pengamatan sehari-hari: sinyal ponsel vs foto rontgen di rumah sakit',
    everydayHint:
      'Coba ingat: mengapa saat foto rontgen kita diminta keluar ruangan atau memakai pelindung, sementara saat mendengar radio tidak?',
    url: 'https://www.youtube.com/watch?v=zI2vRwFKnHQ',
    icon: ShieldAlert,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
  },
];

interface PendahuluanViewProps {
  onGoToInti: () => void;
  onOpenLab: () => void;
}

export function PendahuluanView({ onGoToInti, onOpenLab }: PendahuluanViewProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = APERSEPSI_PHENOMENA[selectedIdx];
  const CurrentIcon = current.icon;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-8">
      {/* Compact Lesson Stage Indicator */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
        <span className="font-semibold text-slate-900">1. Pendahuluan</span>
        <span aria-hidden="true">→</span>
        <span>2. Inti (Eksperimen Lab)</span>
        <span aria-hidden="true">→</span>
        <span>3. Icebreaking</span>
        <span aria-hidden="true">→</span>
        <span>4. Turnamen Kartu</span>
        <span aria-hidden="true">→</span>
        <span>5. Penutupan</span>
      </div>

      {/* Hero Title + Learning Objectives + Everyday Curiosity Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-sky-700">
              Pendahuluan · Pendekatan Pembelajaran Mendalam
            </p>
            <h1
              className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Amati Sekitar Kita Sebelum Belajar Fisikanya
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap hari kita memakai ponsel, berjemur di bawah sinar Matahari, dan mendengar tentang foto rontgen di rumah sakit. Mari mulai dari rasa ingin tahu tanpa menghafal rumus terlebih dahulu.
            </p>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-slate-100">
            <h2 className="text-sm font-bold text-slate-900">Tujuan Pembelajaran</h2>
            <ol className="space-y-2 text-sm text-slate-700 leading-relaxed list-decimal list-inside">
              <li>
                Menemukan hubungan antara fenomena sehari-hari (HP/Wi-Fi, cahaya Matahari, dan rontgen) dengan konsep gelombang elektromagnetik.
              </li>
              <li>
                Membandingkan urutan jenis gelombang dari energi terkuat hingga terlemah beserta kegunaannya.
              </li>
              <li>
                Membedakan mana paparan gelombang yang aman untuk aktivitas harian dan mana yang perlu dibatasi.
              </li>
            </ol>
          </div>

          {/* Deep Learning 3 Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-100">
              <p className="text-xs font-bold text-sky-900">Berkesadaran</p>
              <p className="text-xs text-sky-800/90 mt-0.5 leading-snug">
                Menyadari fenomena tak kasat mata yang bekerja di sekitar tubuh kita.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
              <p className="text-xs font-bold text-amber-900">Bermakna</p>
              <p className="text-xs text-amber-800/90 mt-0.5 leading-snug">
                Berawal dari pertanyaan nyata yang dialami siswa setiap hari.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <p className="text-xs font-bold text-emerald-900">Menggembirakan</p>
              <p className="text-xs text-emerald-800/90 mt-0.5 leading-snug">
                Berdiskusi santai lalu menguji dugaan lewat permainan tim.
              </p>
            </div>
          </div>
        </div>

        {/* Right: 3 Everyday Phenomena Selector (No textbook formulas yet!) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-slate-900">
              3 Pengamatan Sehari-hari
            </h2>
            <p className="text-xs text-slate-500">
              Pilih salah satu pertanyaan untuk memutar videonya dan berdiskusi 2–3 menit.
            </p>
          </div>

          <div className="space-y-2.5">
            {APERSEPSI_PHENOMENA.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      active ? 'bg-white/15 text-white' : `${item.accentBg} ${item.accentText}`
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <div
                      className={`text-[11px] font-semibold ${
                        active ? 'text-sky-200' : 'text-slate-500'
                      }`}
                    >
                      {item.shortLabel}
                    </div>
                    <p
                      className={`text-xs leading-snug font-medium ${
                        active ? 'text-white' : 'text-slate-800'
                      }`}
                    >
                      {item.question}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenLab}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <FlaskConical className="w-4 h-4" />
            Intip Visualisasi di Lab Gelombang
          </button>
        </div>
      </section>

      {/* Apersepsi: YouTube Video player focused strictly on the selected everyday question */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-slate-500">{current.context}</p>
            <h2
              className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {current.question}
            </h2>
          </div>

          {/* Video Switcher */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {APERSEPSI_PHENOMENA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedIdx === idx
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Embedded YouTube Player */}
          <div className="lg:col-span-8 space-y-2.5">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
              <iframe
                key={current.id}
                src={`https://www.youtube-nocookie.com/embed/${current.id}?rel=0`}
                title={current.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div>
                <strong className="text-slate-900">{current.title}</strong>
                <span aria-hidden="true"> · </span>
                <span>{current.channel}</span>
              </div>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap"
              >
                Buka di YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-xs text-slate-500">
              Sumber video: {current.channel} (YouTube). Materi ini akan dihubungkan dengan Fisika SMA/MA Kelas XII Bab 5 (Kemendikbudristek, 2022) setelah diskusi kelas selesai.
            </p>
          </div>

          {/* Everyday Discussion Prompt (Strictly no formulas or textbook definitions) */}
          <div className="lg:col-span-4 space-y-4">
            <div className={`p-4 rounded-xl border ${current.accentBg} ${current.accentBorder} space-y-2`}>
              <div className={`flex items-center gap-2 text-xs font-bold ${current.accentText}`}>
                <CurrentIcon className="w-4 h-4" />
                <span>Arah Diskusi Kelas (2–3 Menit)</span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {current.everydayHint}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900">Langkah Apersepsi Guru</h3>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-700 leading-snug list-decimal list-inside">
                <li>Ajak siswa menebak jawabannya dulu secara lisan sebelum memutar video.</li>
                <li>Putar video 1–2 menit (nyalakan subtitle Indonesia di YouTube bila diperlukan).</li>
                <li>Tampung 2–3 pendapat berbeda — belum perlu membetulkan dengan istilah rumus.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Transition CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-sm text-slate-600">
          Sudah selesai mengamati dan berdiskusi? Masuk ke <strong>Kegiatan Inti</strong> untuk bereksperimen bersama kelompok di Lab Gelombang.
        </p>
        <button
          type="button"
          onClick={onGoToInti}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-sm sm:text-base font-semibold hover:bg-slate-800 transition-colors cursor-pointer shadow-sm"
        >
          <Play className="w-4 h-4" />
          Lanjut ke Inti (Eksperimen Kelompok)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
