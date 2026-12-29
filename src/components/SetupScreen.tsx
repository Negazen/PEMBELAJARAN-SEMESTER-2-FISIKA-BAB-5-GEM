import { FlaskConical, Play, RotateCcw } from 'lucide-react';
import { TEAM_PALETTE } from '../data/cards';
import { GameConfig, GameMode } from '../types/game';
import { HeroWaveDiagram } from './CardBackArt';
import { GameGuide } from './GameGuide';

interface SetupScreenProps {
  config: GameConfig;
  hasSavedMatch: boolean;
  savedMatchInfo?: string;
  onChangeConfig: (next: GameConfig) => void;
  onStartGame: () => void;
  onResumeMatch: () => void;
  onOpenLab: () => void;
}

export function SetupScreen({
  config,
  hasSavedMatch,
  savedMatchInfo,
  onChangeConfig,
  onStartGame,
  onResumeMatch,
  onOpenLab,
}: SetupScreenProps) {
  const setTeamCount = (count: 2 | 3 | 4) => {
    const names = [...config.teamNames];
    while (names.length < count) {
      names.push(TEAM_PALETTE[names.length]?.name ?? `Tim ${names.length + 1}`);
    }
    onChangeConfig({ ...config, teamCount: count, teamNames: names.slice(0, count) });
  };

  const updateTeamName = (index: number, value: string) => {
    const next = [...config.teamNames];
    next[index] = value;
    onChangeConfig({ ...config, teamNames: next });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Editorial Intro & Physics Visual */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <p className="text-xs font-medium text-slate-500">
              1. Pendahuluan → 2. Inti (Eksperimen) → 3. Icebreaking → <strong className="text-slate-900">4. Cek Pemahaman (Turnamen Kartu)</strong> → 5. Penutupan
            </p>
            <h1
              className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.08] text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Turnamen Kartu: Cek Pemahaman Siswa
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Setelah bereksperimen di Lab Gelombang dan bermain icebreaking, uji penguasaan tiap siswa! Kapten berperan membimbing anggota (briefing 1 menit), dan setiap siswa hanya punya <strong>1× kesempatan menjawab</strong>.
            </p>
          </div>

          {/* Bespoke Vector E-B Wave Visual Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Perambatan Medan Listrik & Magnet (E ⊥ B)
                </h2>
                <p className="text-xs text-slate-500">
                  Seluruh kartu merujuk ringkas ke materi Bab 5 Fisika Kelas XII
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenLab}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                <FlaskConical className="w-4 h-4" />
                Buka Lab
              </button>
            </div>
            <HeroWaveDiagram />
          </div>

          {/* Concise Rules Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                Format: Cerdas Cermat “Rebut & ×2”
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pilih kartu bernilai 100 / 200 / 300. Bila tim menjawab salah, tim lawan langsung mendapat 1× kesempatan <strong>Rebut Poin!</strong>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                2 Kartu Aksi Selalu Terlihat
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>×2 Poin</strong> (gandakan poin kartu) & <strong>Oper Soal</strong> (lempar ke lawan). Keduanya tampil langsung di papan skor tim dan di dalam kartu soal.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Classroom Match Setup Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <h2
                className="text-xl font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Pengaturan Kelas
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Siap dimainkan langsung tanpa login. Skor tersimpan otomatis.
              </p>
            </div>

            {/* Game Mode */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-800 block">
                Mode Permainan
              </label>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'duel', label: 'Duel Kartu' },
                    { id: 'buzz', label: 'Cepat Tepat' },
                  ] as { id: GameMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onChangeConfig({ ...config, mode: m.id })}
                    className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      config.mode === m.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500">
                {config.mode === 'duel'
                  ? 'Rekomendasi: tim bergiliran memilih kartu, salah = tim lain boleh Rebut Poin.'
                  : 'Guru membuka kartu lalu menunjuk tim tercepat yang angkat tangan.'}
              </p>
            </div>

            {/* Team Count */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-800">Jumlah Tim</label>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {([2, 3, 4] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setTeamCount(cnt)}
                      className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                        config.teamCount === cnt
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cnt} Tim
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Array.from({ length: config.teamCount }).map((_, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: TEAM_PALETTE[idx]?.colorHex ?? '#0f172a' }}
                    />
                    <input
                      type="text"
                      value={config.teamNames[idx] ?? ''}
                      onChange={(e) => updateTeamName(idx, e.target.value)}
                      maxLength={20}
                      placeholder={`Tim ${idx + 1}`}
                      aria-label={`Nama tim ${idx + 1}`}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Deck Size & Timer */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-800 block">
                  Jumlah Kartu
                </label>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                  {([2, 3, 4] as const).map((perCat) => (
                    <button
                      key={perCat}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, cardsPerCategory: perCat })}
                      className={`py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                        config.cardsPerCategory === perCat
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {perCat * 4}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="timer-select" className="text-sm font-semibold text-slate-800 block">
                  Timer Diskusi
                </label>
                <select
                  id="timer-select"
                  value={config.timerSeconds}
                  onChange={(e) =>
                    onChangeConfig({
                      ...config,
                      timerSeconds: Number(e.target.value) as 0 | 30 | 45 | 60,
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                >
                  <option value={30}>30 detik</option>
                  <option value={45}>45 detik</option>
                  <option value={60}>60 detik</option>
                  <option value={0}>Tanpa timer</option>
                </select>
              </div>
            </div>

            {/* Wrong penalty toggle */}
            <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                checked={config.penaltyOnWrong}
                onChange={(e) =>
                  onChangeConfig({ ...config, penaltyOnWrong: e.target.checked })
                }
                className="mt-0.5 w-4 h-4 accent-slate-900 rounded cursor-pointer"
              />
              <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                Aktifkan pengurangan <strong>−50% nilai kartu</strong> jika jawaban kurang tepat (dapat ditangkis Perisai Faraday).
              </span>
            </label>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={onStartGame}
              className="w-full py-3.5 px-5 rounded-xl bg-slate-900 text-white text-base font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Play className="w-4 h-4" />
              Mulai Permainan
            </button>

            {hasSavedMatch && (
              <button
                type="button"
                onClick={onResumeMatch}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Lanjutkan Sesi ({savedMatchInfo})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Step-by-Step Instructions & Assessment Guide */}
      <section aria-label="Instruksi permainan dan evaluasi" className="pt-2 border-t border-slate-200">
        <GameGuide />
      </section>
    </div>
  );
}
