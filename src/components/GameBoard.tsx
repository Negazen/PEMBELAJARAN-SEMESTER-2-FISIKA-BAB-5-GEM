import { useState } from 'react';
import { Check, Flag, HelpCircle, Minus, Plus, Settings, Shield, SkipForward, X, Zap } from 'lucide-react';
import { SUBBAB_META, SUBBAB_ORDER } from '../data/cards';
import { GameMode, PhysicsCard, RoundLogItem, Team } from '../types/game';
import { SubbabGraphic } from './CardBackArt';
import { GameGuide } from './GameGuide';

interface GameBoardProps {
  mode: GameMode;
  teams: Team[];
  activeTeamIndex: number;
  deck: PhysicsCard[];
  playedCardIds: string[];
  roundLog: RoundLogItem[];
  onSelectCard: (card: PhysicsCard) => void;
  onAdjustScore: (teamId: string, delta: number) => void;
  onSkipTurn: () => void;
  onEndGame: () => void;
  onOpenSetup?: () => void;
  onToggleDouble?: (teamId: string) => void;
}

const TYPE_SHORT: Record<PhysicsCard['type'], string> = {
  mcq: 'Pilihan',
  order: 'Urutkan',
  truefalse: 'Benar/Salah',
  calc: 'Hitung',
};

export function GameBoard({
  mode,
  teams,
  activeTeamIndex,
  deck,
  playedCardIds,
  roundLog,
  onSelectCard,
  onAdjustScore,
  onSkipTurn,
  onEndGame,
  onOpenSetup,
  onToggleDouble,
}: GameBoardProps) {
  const [showGuide, setShowGuide] = useState(false);
  const remaining = deck.length - playedCardIds.length;
  const activeTeam = teams[activeTeamIndex] ?? teams[0];
  const lastLog = roundLog[roundLog.length - 1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-6">
      {/* Turn Banner & Quick Progress */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {mode === 'duel' ? 'Mode Duel Kartu (Giliran Tim)' : 'Mode Cepat Tepat (Pemandu Guru)'}
            <span aria-hidden="true"> · </span>
            Tersisa <span className="font-mono font-semibold text-slate-900 tabular-nums">{remaining}</span> dari {deck.length} kartu
          </p>
          <h1
            className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-0.5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {mode === 'duel'
              ? `Giliran ${activeTeam.name} memilih kartu`
              : 'Pilih kartu tantangan untuk seluruh kelas'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            Panduan
          </button>
          {onOpenSetup && (
            <button
              type="button"
              onClick={onOpenSetup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Settings className="w-4 h-4" />
              Pengaturan
            </button>
          )}
          {mode === 'duel' && (
            <button
              type="button"
              onClick={onSkipTurn}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <SkipForward className="w-4 h-4" />
              Ganti Giliran
            </button>
          )}
          <button
            type="button"
            onClick={onEndGame}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Flag className="w-4 h-4" />
            Akhiri & Podium
          </button>
        </div>
      </div>

      {/* Team Scoreboard Strip */}
      <section
        aria-label="Papan skor tim"
        className={`grid gap-3 ${
          teams.length === 2
            ? 'grid-cols-1 sm:grid-cols-2'
            : teams.length === 3
            ? 'grid-cols-1 sm:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {teams.map((team, idx) => {
          const isTurn = mode === 'duel' && idx === activeTeamIndex;
          return (
            <div
              key={team.id}
              className={`bg-white rounded-xl p-4 border transition-all flex flex-col justify-between gap-3 ${
                isTurn
                  ? 'border-slate-900 ring-2 ring-slate-900/10 shadow-md'
                  : 'border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: team.colorHex }}
                    />
                    <span className="font-bold text-slate-900 truncate">{team.name}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {isTurn ? 'Giliran aktif' : `Benar ${team.correctCount} · Salah ${team.wrongCount}`}
                    {team.shieldActive && (
                      <span className="ml-2 text-sky-700 font-semibold inline-flex items-center gap-0.5">
                        <Shield className="w-3 h-3" /> Perisai
                      </span>
                    )}
                    {team.doubleActive && (
                      <span className="ml-2 text-amber-700 font-semibold inline-flex items-center gap-0.5">
                        <Zap className="w-3 h-3" /> ×2
                      </span>
                    )}
                  </div>
                </div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums leading-none">
                  {team.score}
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                {/* 2 Visible Action Cards per Team */}
                <div className="flex items-center gap-1.5" aria-label="Kartu aksi tim">
                  <button
                    type="button"
                    disabled={!onToggleDouble || (team.actions.double <= 0 && !team.doubleActive)}
                    onClick={() => onToggleDouble?.(team.id)}
                    title="Aktifkan poin ganda (×2) untuk kartu berikutnya"
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap ${
                      team.doubleActive
                        ? 'bg-amber-500 border-amber-500 text-white'
                        : team.actions.double > 0
                        ? 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    <Zap className="w-3 h-3" />
                    {team.doubleActive ? '×2 SIAP' : `×2 (${team.actions.double})`}
                  </button>

                  <span
                    title="Digunakan di dalam kartu soal untuk melempar soal ke lawan"
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border whitespace-nowrap ${
                      team.actions.pass > 0
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
                        : 'bg-slate-100 border-slate-200 text-slate-400 opacity-50'
                    }`}
                  >
                    Oper ({team.actions.pass})
                  </span>

                  {/* Subbab progress dot count */}
                  <span
                    className="hidden sm:inline-flex items-center gap-1 ml-1 text-[11px] font-mono text-slate-500 tabular-nums"
                    title="Lengkapi 4 subbab (A–D) untuk bonus +300 poin"
                  >
                    {SUBBAB_ORDER.map((sub) => {
                      const has = team.collectedSubbab.includes(sub);
                      return (
                        <span
                          key={sub}
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            backgroundColor: has ? SUBBAB_META[sub].accentHex : '#e2e8f0',
                          }}
                        />
                      );
                    })}
                  </span>
                </div>

                {/* Manual Teacher Score Adjustment */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onAdjustScore(team.id, -50)}
                    aria-label={`Kurangi 50 poin ${team.name}`}
                    className="w-7 h-7 rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdjustScore(team.id, 50)}
                    aria-label={`Tambah 50 poin ${team.name}`}
                    className="w-7 h-7 rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Recent Move Notice */}
      {lastLog && (
        <div className="text-xs sm:text-sm text-slate-600 bg-white/80 border border-slate-200 rounded-lg px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <span>
            Terakhir: <strong className="text-slate-900">{lastLog.teamName}</strong> pada kartu{' '}
            <span className="font-mono font-semibold text-slate-900">{lastLog.cardCode}</span> ({lastLog.cardTitle}) —{' '}
            {lastLog.outcome === 'correct'
              ? `Benar (+${lastLog.awardedDelta})`
              : lastLog.outcome === 'shielded'
              ? 'Dilindungi Perisai Faraday (0)'
              : lastLog.outcome === 'wrong'
              ? `Kurang tepat (${lastLog.awardedDelta})`
              : 'Dilewati (0)'}
          </span>
        </div>
      )}

      {/* Card Table Market: 4 Subbab Columns */}
      <section aria-label="Meja kartu tantangan" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SUBBAB_ORDER.map((subId) => {
          const meta = SUBBAB_META[subId];
          const cards = deck.filter((c) => c.subbab === subId);

          return (
            <div key={subId} className="space-y-3">
              {/* Column Header */}
              <div className="pb-2 border-b-2" style={{ borderColor: meta.accentHex }}>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-bold text-slate-900 text-base truncate">{meta.shortTitle}</h2>
                  <span className="text-[11px] font-mono text-slate-500 shrink-0">{meta.bookPages}</span>
                </div>
              </div>

              {/* Playing Cards Stack */}
              <div className="space-y-3">
                {cards.map((card) => {
                  const isPlayed = playedCardIds.includes(card.id);
                  const logEntry = isPlayed ? roundLog.find((r) => r.cardId === card.id) : null;

                  return (
                    <button
                      key={card.id}
                      type="button"
                      disabled={isPlayed}
                      onClick={() => onSelectCard(card)}
                      className={`w-full text-left rounded-xl p-4 border transition-all card-elevate flex flex-col justify-between min-h-[152px] ${
                        isPlayed
                          ? 'bg-slate-100/90 border-slate-200 opacity-65 cursor-default'
                          : 'bg-white border-slate-300 shadow-sm hover:border-slate-900 hover:shadow-md cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums leading-none">
                            {card.points}
                          </div>
                          <div className="text-[11px] font-medium text-slate-500 mt-1">
                            {card.difficulty} · {TYPE_SHORT[card.type]}
                          </div>
                        </div>
                        <SubbabGraphic
                          subbab={card.subbab}
                          colorHex={isPlayed ? '#94a3b8' : meta.accentHex}
                          className="w-12 h-9 shrink-0"
                        />
                      </div>

                      <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        {isPlayed ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 truncate">
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            {logEntry
                              ? `${logEntry.teamName} (${logEntry.awardedDelta > 0 ? `+${logEntry.awardedDelta}` : logEntry.awardedDelta})`
                              : 'Selesai'}
                          </span>
                        ) : (
                          <>
                            <span className="text-xs font-semibold text-slate-800">
                              Buka Kartu
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">{card.code}</span>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Mid-game Instructions Modal */}
      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Panduan permainan dan aturan evaluasi"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="bg-slate-50 rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 sm:p-6 space-y-4 modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Tutup panduan"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <GameGuide compact />
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
              >
                Kembali ke Meja Kartu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
