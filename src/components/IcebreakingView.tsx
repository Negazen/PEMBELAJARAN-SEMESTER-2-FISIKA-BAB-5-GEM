import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Trophy,
} from 'lucide-react';
import { sfx } from '../utils/audio';

interface WaveCardItem {
  id: string;
  name: string;
  hint: string;
  color: string;
}

const WAVE_CARDS: WaveCardItem[] = [
  {
    id: 'radio',
    name: 'Gelombang Radio',
    hint: 'Frekuensi terendah · siaran FM & teleskop radio',
    color: '#0284c7',
  },
  {
    id: 'micro',
    name: 'Gelombang Mikro',
    hint: 'Dipakai ponsel, radar pesawat, & oven microwave',
    color: '#0d9488',
  },
  {
    id: 'ir',
    name: 'Inframerah (IR)',
    hint: 'Remote TV, termometer tembak, & efek rumah kaca',
    color: '#ea580c',
  },
  {
    id: 'visible',
    name: 'Cahaya Tampak',
    hint: 'Bisa dilihat mata manusia (Merah–Ungu)',
    color: '#16a34a',
  },
  {
    id: 'uv',
    name: 'Sinar Ultraviolet',
    hint: 'Vitamin D (UV-A) & sterilisasi air/alat medis',
    color: '#4f46e5',
  },
  {
    id: 'xray',
    name: 'Sinar X',
    hint: 'Foto rontgen tulang; diserap oleh jaringan padat',
    color: '#7c3aed',
  },
  {
    id: 'gamma',
    name: 'Sinar Gamma (γ)',
    hint: 'Energi tertinggi · terapi sel kanker & radioaktif',
    color: '#e11d48',
  },
];

const SAMPLE_YES_NO_QUESTIONS = [
  'Apakah gelombangku bisa dilihat oleh mata manusia?',
  'Apakah energiku lebih tinggi daripada cahaya tampak?',
  'Apakah aku dipakai di rumah (HP, TV, atau dapur)?',
  'Apakah aku bisa menembus kulit dan tulang (rontgen)?',
  'Apakah paparan berlebihku berbahaya bagi sel tubuh?',
  'Apakah panjang gelombangku lebih besar dari inframerah?',
];

interface RoundResult {
  round: number;
  winner: string;
  leftCard: string;
  rightCard: string;
  turns: number;
}

interface IcebreakingViewProps {
  onGoToTurnamen: () => void;
}

function pickDistinctPair(): [WaveCardItem, WaveCardItem] {
  const firstIdx = Math.floor(Math.random() * WAVE_CARDS.length);
  let secondIdx = Math.floor(Math.random() * WAVE_CARDS.length);
  while (secondIdx === firstIdx) {
    secondIdx = Math.floor(Math.random() * WAVE_CARDS.length);
  }
  return [WAVE_CARDS[firstIdx], WAVE_CARDS[secondIdx]];
}

export function IcebreakingView({ onGoToTurnamen }: IcebreakingViewProps) {
  const [leftName, setLeftName] = useState('Kelompok 1');
  const [rightName, setRightName] = useState('Kelompok 2');
  const [leftCard, setLeftCard] = useState<WaveCardItem>(WAVE_CARDS[1]);
  const [rightCard, setRightCard] = useState<WaveCardItem>(WAVE_CARDS[5]);
  const [leftRevealed, setLeftRevealed] = useState(false);
  const [rightRevealed, setRightRevealed] = useState(false);

  const [turn, setTurn] = useState<'left' | 'right'>('left');
  const [questionCount, setQuestionCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState<RoundResult[]>([]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleShufflePair = () => {
    const [a, b] = pickDistinctPair();
    setLeftCard(a);
    setRightCard(b);
    setLeftRevealed(false);
    setRightRevealed(false);
    setQuestionCount(0);
    setSeconds(0);
    setRunning(false);
    setTurn('left');
    sfx.cardFlip();
  };

  const handleSwitchTurn = () => {
    setTurn((t) => (t === 'left' ? 'right' : 'left'));
    setQuestionCount((c) => c + 1);
    sfx.click();
  };

  const handleDeclareWinner = (winnerSide: 'left' | 'right') => {
    setRunning(false);
    setLeftRevealed(true);
    setRightRevealed(true);
    sfx.correct();
    setHistory((prev) => [
      {
        round: prev.length + 1,
        winner: winnerSide === 'left' ? leftName : rightName,
        leftCard: leftCard.name,
        rightCard: rightCard.name,
        turns: questionCount,
      },
      ...prev,
    ]);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-8">
      {/* Stage Breadcrumb */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
        <span>1. Pendahuluan</span>
        <span aria-hidden="true">→</span>
        <span>2. Inti (Eksperimen)</span>
        <span aria-hidden="true">→</span>
        <span className="font-semibold text-slate-900">3. Icebreaking</span>
        <span aria-hidden="true">→</span>
        <span>4. Turnamen Kartu</span>
        <span aria-hidden="true">→</span>
        <span>5. Penutupan</span>
      </div>

      {/* Header + Quick Rules */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-amber-700">
              Icebreaking · 2 Kelompok vs 2 Kelompok
            </p>
            <h1
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Werewolf Gelombang (Tebak Cepat ala Eat Bulaga)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Panggil <strong>2 kelompok maju sekaligus</strong>. Setiap perwakilan membawa kartu jenis gelombang di kepala sendiri tanpa melihat, lalu bergantian bertanya cepat ke tim lawan sampai berhasil menebak gelombangnya!
            </p>
          </div>
          <button
            type="button"
            onClick={handleShufflePair}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-4 h-4" />
            Acak Kartu Ronde Baru
          </button>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100 text-xs text-slate-700">
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong className="block text-slate-900 mb-0.5">1. Maju 2 Kelompok</strong>
            1 penebak berdiri membelakangi proyektor atau memakai kartu di dahi.
          </li>
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong className="block text-slate-900 mb-0.5">2. Tanya Cepat (Ya/Tidak)</strong>
            Penebak bertanya bergantian cepat-cepatan kepada pihak lawan tentang ciri gelombang di kepalanya.
          </li>
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong className="block text-slate-900 mb-0.5">3. Lawan Wajib Jujur</strong>
            Lawan hanya boleh menjawab <strong>Ya</strong>, <strong>Tidak</strong>, atau <strong>Bisa jadi</strong> — dilarang menyebut nama spektrum.
          </li>
          <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong className="block text-slate-900 mb-0.5">4. Tebak Lebih Cepat Menang</strong>
            Siapa yang lebih dulu menebak jenis gelombang di kepalanya dengan benar langsung menang ronde!
          </li>
        </ol>
      </section>

      {/* Duel Arena */}
      <section className="space-y-4">
        {/* Control Bar: Timer + Turn Switch */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {formatTime(seconds)}
            </div>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? 'Jeda' : 'Mulai'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSeconds(0);
                setQuestionCount(0);
                setRunning(false);
              }}
              aria-label="Reset stopwatch"
              className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-600">
              Giliran tanya:{' '}
              <strong className="text-slate-900">
                {turn === 'left' ? leftName : rightName}
              </strong>{' '}
              <span className="font-mono text-slate-500 tabular-nums">
                ({questionCount} pergantian)
              </span>
            </span>
            <button
              type="button"
              onClick={handleSwitchTurn}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              Ganti Giliran Cepat ⇄
            </button>
          </div>
        </div>

        {/* 2 Facing Group Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              side: 'left' as const,
              name: leftName,
              setName: setLeftName,
              card: leftCard,
              revealed: leftRevealed,
              setRevealed: setLeftRevealed,
              accent: '#0284c7',
            },
            {
              side: 'right' as const,
              name: rightName,
              setName: setRightName,
              card: rightCard,
              revealed: rightRevealed,
              setRevealed: setRightRevealed,
              accent: '#d97706',
            },
          ].map((slot) => {
            const isTurn = turn === slot.side;
            return (
              <div
                key={slot.side}
                className={`bg-white rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-all ${
                  isTurn
                    ? 'border-slate-900 ring-2 ring-slate-900/10 shadow-md'
                    : 'border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={slot.name}
                    onChange={(e) => slot.setName(e.target.value)}
                    aria-label={`Nama tim ${slot.side === 'left' ? 'kiri' : 'kanan'}`}
                    className="font-bold text-lg text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 w-full max-w-[220px] focus:outline-none focus:border-slate-900"
                  />
                  {isTurn && (
                    <span className="text-xs font-bold text-slate-900 whitespace-nowrap">
                      Giliran Bertanya
                    </span>
                  )}
                </div>

                {/* Headband Card Display */}
                <div
                  className="rounded-xl p-6 text-center min-h-[168px] flex flex-col items-center justify-center gap-2 border-2 border-dashed"
                  style={
                    slot.revealed
                      ? {
                          backgroundColor: `${slot.card.color}12`,
                          borderColor: slot.card.color,
                        }
                      : {
                          backgroundColor: '#f8fafc',
                          borderColor: '#cbd5e1',
                        }
                  }
                >
                  {slot.revealed ? (
                    <>
                      <span className="text-[11px] font-semibold text-slate-500">
                        Kartu di Kepala {slot.name}
                      </span>
                      <div
                        className="text-2xl sm:text-3xl font-bold tracking-tight"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: slot.card.color,
                        }}
                      >
                        {slot.card.name}
                      </div>
                      <p className="text-xs text-slate-600 max-w-xs">{slot.card.hint}</p>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-7 h-7 text-slate-400" />
                      <p className="text-sm font-semibold text-slate-700">
                        Kartu Tersembunyi
                      </p>
                      <p className="text-xs text-slate-500 max-w-xs">
                        Pastikan penebak {slot.name} tidak melihat layar saat guru membuka kartu.
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => slot.setRevealed((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    {slot.revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {slot.revealed ? 'Sembunyikan Kartu' : 'Tampilkan ke Kelas'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeclareWinner(slot.side)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold cursor-pointer"
                    style={{ backgroundColor: slot.accent }}
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    Benar! {slot.name} Menang
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sample Questions & History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-slate-900">
              Contoh Pertanyaan Cepat (Ya / Tidak)
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {SAMPLE_YES_NO_QUESTIONS.map((q) => (
                <li
                  key={q}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 leading-snug"
                >
                  “{q}”
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-slate-900">Riwayat Pemenang Ronde</h2>
            {history.length === 0 ? (
              <p className="text-xs text-slate-500">
                Belum ada ronde selesai. Klik tombol “Benar! Menang” setelah penebak berhasil menjawab.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 text-xs">
                {history.slice(0, 5).map((h) => (
                  <li key={h.round} className="py-2 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono font-bold text-slate-500 mr-2">R{h.round}</span>
                      <strong className="text-slate-900">{h.winner}</strong>
                      <span className="text-slate-500"> ({h.leftCard} vs {h.rightCard})</span>
                    </div>
                    <span className="font-mono text-slate-500 shrink-0 tabular-nums">
                      {h.turns}x tanya
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Transition CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-sm text-slate-600">
          Suasana kelas sudah hangat dan siap bertanding? Lanjut ke <strong>Cek Pemahaman (Turnamen Kartu)</strong>.
        </p>
        <button
          type="button"
          onClick={onGoToTurnamen}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-sm sm:text-base font-semibold hover:bg-slate-800 transition-colors cursor-pointer shadow-sm"
        >
          Lanjut ke Cek Pemahaman (Turnamen Kartu)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
