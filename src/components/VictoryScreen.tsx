import { ArrowRight, RotateCcw, Settings, Trophy } from 'lucide-react';
import { ALL_CARDS, SUBBAB_META } from '../data/cards';
import { RoundLogItem, Team } from '../types/game';

interface VictoryScreenProps {
  teams: Team[];
  roundLog: RoundLogItem[];
  onPlayAgain: () => void;
  onNewSetup: () => void;
  onGoToPenutupan?: () => void;
}

export function VictoryScreen({
  teams,
  roundLog,
  onPlayAgain,
  onNewSetup,
  onGoToPenutupan,
}: VictoryScreenProps) {
  const ranked = [...teams].sort((a, b) => b.score - a.score || b.correctCount - a.correctCount);
  const topScore = ranked[0]?.score ?? 0;
  const winners = ranked.filter((t) => t.score === topScore);
  const isTie = winners.length > 1;

  const missed = roundLog.filter((item) => item.outcome === 'wrong' || item.outcome === 'shielded');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Winner Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
          <Trophy className="w-6 h-6" />
        </div>
        <p className="text-sm font-medium text-slate-500">
          Permainan Selesai · {roundLog.length} kartu dimainkan
        </p>
        <h1
          className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {isTie
            ? `Hasil Seri: ${winners.map((w) => w.name).join(' & ')}`
            : `Juara: ${winners[0]?.name}`}
        </h1>
        <p className="font-mono text-lg font-semibold text-slate-700 tabular-nums">
          Skor tertinggi: {topScore.toLocaleString('id-ID')} poin
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          {onGoToPenutupan && (
            <button
              type="button"
              onClick={onGoToPenutupan}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Lanjut ke Penutupan (PPT & Asesmen)
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onPlayAgain}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer ${
              onGoToPenutupan
                ? 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-50'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            Main Lagi (Tim Sama)
          </button>
          <button
            type="button"
            onClick={onNewSetup}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            Atur Tim Baru
          </button>
        </div>
      </div>

      {/* Standings Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">Klasemen Akhir</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-6">Peringkat</th>
                <th className="py-3 px-4">Nama Tim</th>
                <th className="py-3 px-4 text-right">Benar</th>
                <th className="py-3 px-4 text-right">Kurang Tepat</th>
                <th className="py-3 px-4 text-right">Subbab</th>
                <th className="py-3 px-6 text-right">Skor Akhir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {ranked.map((team, idx) => (
                <tr key={team.id} className={idx === 0 ? 'bg-amber-50/40' : ''}>
                  <td className="py-3.5 px-6 font-mono font-bold text-slate-700">
                    #{idx + 1}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-sm shrink-0"
                        style={{ backgroundColor: team.colorHex }}
                      />
                      {team.name}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-emerald-700 font-semibold">
                    {team.correctCount}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-600">
                    {team.wrongCount}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-700">
                    {team.collectedSubbab.length}/4
                    {team.combosEarned > 0 ? ' (Lengkap)' : ''}
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono text-lg font-bold text-slate-900">
                    {team.score.toLocaleString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Classroom Concept Debrief */}
      {missed.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Evaluasi Konsep untuk Dibahas Bersama
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Kartu yang sempat kurang tepat selama permainan untuk penguatan di akhir kelas.
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {missed.map((entry, idx) => {
              const card = ALL_CARDS.find((c) => c.id === entry.cardId);
              const meta = SUBBAB_META[entry.subbab];
              return (
                <div key={`${entry.cardId}-${idx}`} className="py-3.5 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className={`font-semibold ${meta.textClass}`}>{meta.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{entry.cardCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>Dijawab oleh {entry.teamName}</span>
                  </div>
                  <p className="font-semibold text-sm text-slate-900">{entry.cardTitle}</p>
                  {card && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {card.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
