import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  FlaskConical,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Shuffle,
  X,
  Zap,
} from 'lucide-react';
import { ACTION_CARDS, SUBBAB_META } from '../data/cards';
import { ActionCardId, GameMode, PhysicsCard, Team } from '../types/game';
import { sfx } from '../utils/audio';

interface CardModalProps {
  card: PhysicsCard;
  mode: GameMode;
  teams: Team[];
  activeTeamIndex: number;
  timerSeconds: number;
  penaltyOnWrong: boolean;
  onUseAction: (teamId: string, actionId: ActionCardId) => void;
  onPassToTeam: (fromTeamId: string, toTeamId: string) => { blocked: boolean };
  onResolve: (payload: {
    answeringTeamId: string;
    outcome: 'correct' | 'wrong' | 'skipped';
    doubleMultiplier: boolean;
    note?: string;
  }) => void;
  onOpenLab: (logFreq?: number, medium?: 'vacuum' | 'water' | 'glass') => void;
  onClose: () => void;
}

const QUESTION_TYPE_LABELS: Record<PhysicsCard['type'], string> = {
  mcq: 'Pilihan Ganda',
  order: 'Urutkan Spektrum',
  truefalse: 'Benar / Salah',
  calc: 'Hitung & Jelaskan',
};

function deterministicShuffle(items: string[], seedStr: string): string[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it's not accidentally identical to the answer order
  if (arr.length > 2 && arr.every((val, idx) => val === items[idx])) {
    const tmp = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = tmp;
  }
  return arr;
}

export function CardModal({
  card,
  mode,
  teams,
  activeTeamIndex,
  timerSeconds,
  penaltyOnWrong,
  onUseAction,
  onPassToTeam,
  onResolve,
  onOpenLab,
  onClose,
}: CardModalProps) {
  const meta = SUBBAB_META[card.subbab];

  // Answering team can change in Buzz mode or when Oper Soal is played
  const [answeringTeamId, setAnsweringTeamId] = useState<string>(
    teams[activeTeamIndex]?.id ?? teams[0]?.id
  );
  const answeringTeam = teams.find((t) => t.id === answeringTeamId) ?? teams[0];

  const [timeLeft, setTimeLeft] = useState<number>(timerSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(timerSeconds > 0);
  const [briefingActive, setBriefingActive] = useState<boolean>(false);
  const [hintShown, setHintShown] = useState<boolean>(false);
  const [showPassPicker, setShowPassPicker] = useState<boolean>(false);
  const [passNotice, setPassNotice] = useState<string | null>(null);

  // Answer state
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [calcRevealed, setCalcRevealed] = useState<boolean>(false);

  const shuffledOrderPool = useMemo(() => {
    if (card.type !== 'order' || !card.orderItems) return [];
    return deterministicShuffle(card.orderItems, card.id);
  }, [card.id, card.orderItems, card.type]);

  const [pickedOrder, setPickedOrder] = useState<string[]>([]);
  const [stealOffer, setStealOffer] = useState<{
    wrongTeamName: string;
    wrongMcqIdx?: number;
    wrongBool?: boolean;
  } | null>(null);
  const [stealUsed, setStealUsed] = useState<boolean>(false);
  const [resolvedState, setResolvedState] = useState<{
    outcome: 'correct' | 'wrong' | 'skipped';
    awardedDelta: number;
    shieldBlocked: boolean;
    teamName: string;
    comboUnlocked: boolean;
  } | null>(null);

  // Countdown effect (supports both answer timer and 60s captain briefing)
  useEffect(() => {
    if (!timerRunning || (timerSeconds <= 0 && !briefingActive) || resolvedState) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          sfx.wrong();
          return 0;
        }
        if (prev <= 6) {
          sfx.tick();
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerSeconds, briefingActive, resolvedState]);

  // Keyboard shortcuts for classroom presenter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && resolvedState) {
        onClose();
      } else if (e.key === ' ' && timerSeconds > 0 && !resolvedState) {
        e.preventDefault();
        setTimerRunning((r) => !r);
      } else if ((e.key === 'h' || e.key === 'H') && !hintShown) {
        setHintShown(true);
        sfx.click();
      } else if (card.type === 'mcq' && !resolvedState && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (card.options && idx < card.options.length) {
          handleSubmitMcq(idx);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedState, timerSeconds, hintShown, card.type, answeringTeamId, answeringTeam.doubleActive]);

  const computePreviewOutcome = (outcome: 'correct' | 'wrong' | 'skipped') => {
    const mult = answeringTeam.doubleActive ? 2 : 1;
    if (outcome === 'correct') {
      const hasSubbab = answeringTeam.collectedSubbab.includes(card.subbab);
      const comboUnlocked =
        !hasSubbab && answeringTeam.collectedSubbab.length === 3;
      return {
        awardedDelta: card.points * mult + (comboUnlocked ? 300 : 0),
        shieldBlocked: false,
        comboUnlocked,
      };
    }
    if (outcome === 'wrong') {
      if (answeringTeam.shieldActive) {
        return { awardedDelta: 0, shieldBlocked: true, comboUnlocked: false };
      }
      return {
        awardedDelta: penaltyOnWrong ? -Math.round(card.points * 0.5) : 0,
        shieldBlocked: false,
        comboUnlocked: false,
      };
    }
    return { awardedDelta: 0, shieldBlocked: false, comboUnlocked: false };
  };

  const finalize = (outcome: 'correct' | 'wrong' | 'skipped', note?: string) => {
    setTimerRunning(false);
    const preview = computePreviewOutcome(outcome);
    if (outcome === 'correct') {
      if (preview.comboUnlocked) sfx.combo();
      else sfx.correct();
    } else if (outcome === 'wrong') {
      sfx.wrong();
    } else {
      sfx.click();
    }

    onResolve({
      answeringTeamId: answeringTeam.id,
      outcome,
      doubleMultiplier: answeringTeam.doubleActive,
      note,
    });

    setResolvedState({
      outcome,
      awardedDelta: preview.awardedDelta,
      shieldBlocked: preview.shieldBlocked,
      teamName: answeringTeam.name,
      comboUnlocked: preview.comboUnlocked,
    });
  };

  const handleSubmitMcq = (idx: number) => {
    if (resolvedState || stealOffer) return;
    setSelectedMcq(idx);
    const isCorrect = idx === card.correctIndex;
    if (!isCorrect && !stealUsed && teams.length > 1) {
      // Offer 1 fast steal ("Rebut Poin!") to rival teams before revealing answer
      sfx.wrong();
      setTimerRunning(false);
      setStealOffer({ wrongTeamName: answeringTeam.name, wrongMcqIdx: idx });
      return;
    }
    finalize(isCorrect ? 'correct' : 'wrong');
  };

  const handleSubmitBool = (val: boolean) => {
    if (resolvedState || stealOffer) return;
    setSelectedBool(val);
    const isCorrect = val === card.correctBoolean;
    finalize(isCorrect ? 'correct' : 'wrong');
  };

  const handlePickStealTeam = (rivalTeamId: string) => {
    setAnsweringTeamId(rivalTeamId);
    setStealUsed(true);
    setStealOffer(null);
    setBriefingActive(false);
    setTimeLeft(Math.min(20, timerSeconds > 0 ? timerSeconds : 20));
    setTimerRunning(true);
    sfx.actionUse();
  };

  const handleCancelSteal = () => {
    setStealOffer(null);
    finalize('wrong');
  };

  const handleToggleOrderItem = (item: string) => {
    if (resolvedState) return;
    sfx.click();
    setPickedOrder((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmitOrder = () => {
    if (resolvedState || !card.orderItems) return;
    if (pickedOrder.length !== card.orderItems.length) return;
    const isCorrect = pickedOrder.every((item, i) => item === card.orderItems![i]);
    finalize(isCorrect ? 'correct' : 'wrong');
  };

  const handleActionClick = (actionId: ActionCardId) => {
    if (resolvedState) return;
    if (actionId === 'pass') {
      setShowPassPicker((v) => !v);
      return;
    }
    if (actionId === 'hint') {
      if (hintShown) return;
      onUseAction(answeringTeam.id, 'hint');
      setHintShown(true);
      sfx.actionUse();
      return;
    }
    if (actionId === 'double' && answeringTeam.doubleActive) return;
    if (actionId === 'shield' && answeringTeam.shieldActive) return;
    onUseAction(answeringTeam.id, actionId);
    sfx.actionUse();
  };

  const handleConfirmPass = (targetId: string) => {
    const res = onPassToTeam(answeringTeam.id, targetId);
    const target = teams.find((t) => t.id === targetId);
    setShowPassPicker(false);
    if (res.blocked) {
      sfx.wrong();
      setPassNotice(`Oper Soal ditangkis oleh Perisai Faraday milik ${target?.name ?? 'tim lawan'}!`);
    } else {
      sfx.actionUse();
      setAnsweringTeamId(targetId);
      setPassNotice(`Kartu berhasil dioper ke ${target?.name ?? 'tim lawan'}!`);
    }
  };

  const totalTimerMax = briefingActive ? 60 : timerSeconds;
  const timerPct = totalTimerMax > 0 ? Math.max(0, (timeLeft / totalTimerMax) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="card-modal-title"
    >
      <div className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-modal-enter my-auto">
        {/* Top Accent Strip */}
        <div
          className="h-2 w-full"
          style={{ backgroundColor: meta.accentHex }}
        />

        {/* Modal Header */}
        <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className={`font-semibold ${meta.textClass}`}>{meta.shortTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{QUESTION_TYPE_LABELS[card.type]}</span>
              <span aria-hidden="true">·</span>
              <span>{card.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{card.sourceRef}</span>
            </div>
            <h2
              id="card-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {card.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <div className="text-xs text-slate-500">Nilai Kartu</div>
              <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                {answeringTeam.doubleActive ? `${card.points * 2} pts` : `${card.points} pts`}
                {answeringTeam.doubleActive && (
                  <span className="text-xs font-semibold text-amber-700 ml-1.5">(×2)</span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup kartu"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Team + Timer Bar */}
        <div className="px-5 sm:px-7 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {/* Active Answering Team */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-slate-500">Menjawab:</span>
            {mode === 'buzz' && !resolvedState ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {teams.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setAnsweringTeamId(t.id);
                      sfx.click();
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      answeringTeamId === t.id
                        ? 'text-white border-transparent'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                    style={
                      answeringTeamId === t.id ? { backgroundColor: t.colorHex } : undefined
                    }
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
                <span
                  className="w-3 h-3 rounded-sm shrink-0"
                  style={{ backgroundColor: answeringTeam.colorHex }}
                />
                <span>{answeringTeam.name}</span>
                {answeringTeam.shieldActive && (
                  <span className="text-xs font-medium text-sky-700 inline-flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> Perisai Aktif
                  </span>
                )}
                {answeringTeam.doubleActive && (
                  <span className="text-xs font-medium text-amber-700 inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> ×2 Aktif
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Timer & Briefing Kapten Controls */}
          {!resolvedState && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setBriefingActive(true);
                  setTimeLeft(60);
                  setTimerRunning(true);
                  sfx.click();
                }}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  briefingActive
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                }`}
              >
                Briefing Kapten 60d
              </button>

              {(timerSeconds > 0 || briefingActive) && (
                <>
                  <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden hidden sm:block">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${timerPct}%`,
                        backgroundColor:
                          timeLeft <= 10 ? '#dc2626' : briefingActive ? '#d97706' : '#0f172a',
                      }}
                    />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-sm font-bold tabular-nums min-w-[48px] ${
                      timeLeft <= 10
                        ? 'text-red-600'
                        : briefingActive
                        ? 'text-amber-700'
                        : 'text-slate-900'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    {timeLeft}s
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                    aria-label={timerRunning ? 'Jeda timer' : 'Lanjutkan timer'}
                  >
                    {timerRunning ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBriefingActive(false);
                      setTimeLeft(timerSeconds);
                      setTimerRunning(timerSeconds > 0);
                    }}
                    className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                    aria-label="Ulang timer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Captain Briefing Reminder */}
        {briefingActive && !resolvedState && (
          <div className="px-5 sm:px-7 py-2.5 bg-amber-50 border-b border-amber-200 text-xs sm:text-sm text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Waktu Briefing Kapten (1 menit):</strong> bimbing anggota yang akan menjawab — ingat, setiap siswa hanya punya <strong>1× kesempatan menjawab</strong>!
            </span>
            <button
              type="button"
              onClick={() => {
                setBriefingActive(false);
                setTimeLeft(timerSeconds);
                setTimerRunning(timerSeconds > 0);
              }}
              className="text-xs font-semibold text-amber-900 underline underline-offset-2 cursor-pointer whitespace-nowrap"
            >
              Selesai briefing
            </button>
          </div>
        )}

        {/* Main Body */}
        <div className="p-5 sm:p-7 space-y-5">
          {/* Simplified 2 Action Cards (ALWAYS visible in any mode!) */}
          {!resolvedState && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-600 mr-1">
                  Kartu Aksi ({answeringTeam.name}):
                </span>
                {ACTION_CARDS.filter((a) => a.id === 'double' || a.id === 'pass').map((action) => {
                  const count = answeringTeam.actions[action.id] ?? 0;
                  const alreadyUsed = action.id === 'double' && answeringTeam.doubleActive;
                  const disabled = (count <= 0 && !alreadyUsed) || alreadyUsed || Boolean(stealOffer);
                  const displayName = action.id === 'double' ? '×2 Poin' : 'Oper Soal';
                  return (
                    <button
                      key={action.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleActionClick(action.id)}
                      title={action.shortRule}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 ${action.accentClass}`}
                    >
                      {action.id === 'double' ? (
                        <Zap className="w-3.5 h-3.5" />
                      ) : (
                        <Shuffle className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {action.id === 'double' && answeringTeam.doubleActive
                          ? '×2 AKTIF'
                          : displayName}
                      </span>
                      <span className="font-mono opacity-80">({count})</span>
                    </button>
                  );
                })}
                {stealUsed && (
                  <span className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md">
                    Kesempatan Rebut Poin!
                  </span>
                )}
              </div>

              {showPassPicker && (
                <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold text-indigo-900 mr-1">
                    Oper kartu ini ke:
                  </span>
                  {teams
                    .filter((t) => t.id !== answeringTeam.id)
                    .map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleConfirmPass(t.id)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg text-white cursor-pointer hover:opacity-90"
                        style={{ backgroundColor: t.colorHex }}
                      >
                        {t.name}
                      </button>
                    ))}
                  <button
                    type="button"
                    onClick={() => setShowPassPicker(false)}
                    className="ml-auto text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              )}

              {stealOffer && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-rose-950">
                    <strong>Kurang tepat ({stealOffer.wrongTeamName})!</strong> Pilih tim lawan untuk <strong>Rebut Poin</strong> (20 detik):
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {teams
                      .filter((t) => t.id !== answeringTeam.id)
                      .map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handlePickStealTeam(t.id)}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg text-white cursor-pointer hover:opacity-90"
                          style={{ backgroundColor: t.colorHex }}
                        >
                          Rebut: {t.name}
                        </button>
                      ))}
                    <button
                      type="button"
                      onClick={handleCancelSteal}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-rose-300 text-rose-900 hover:bg-rose-100 cursor-pointer"
                    >
                      Tutup & Bahas
                    </button>
                  </div>
                </div>
              )}

              {passNotice && (
                <p className="text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg px-3 py-2">
                  {passNotice}
                </p>
              )}
            </div>
          )}

          {/* Prompt */}
          <div className="space-y-3">
            <p className="text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
              {card.prompt}
            </p>
            {card.formula && (
              <div className="inline-block font-mono text-sm sm:text-base font-medium bg-slate-100 text-slate-900 px-4 py-2 rounded-lg border border-slate-200">
                {card.formula}
              </div>
            )}
          </div>

          {/* Hint Box */}
          {hintShown ? (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
              <strong className="font-semibold">Petunjuk: </strong>
              {card.hint}
            </div>
          ) : (
            !resolvedState && (
              <button
                type="button"
                onClick={() => {
                  setHintShown(true);
                  sfx.click();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Buka petunjuk guru (tombol H)
              </button>
            )
          )}

          {/* QUESTION INTERFACE: MCQ */}
          {card.type === 'mcq' && card.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {card.options.map((opt, idx) => {
                const label = String.fromCharCode(65 + idx);
                const isSelected = selectedMcq === idx;
                const isCorrectOpt = idx === card.correctIndex;
                let styleClass =
                  'bg-white border-slate-300 text-slate-900 hover:border-slate-500 hover:bg-slate-50';
                if (resolvedState) {
                  if (isCorrectOpt) {
                    styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (isSelected && !isCorrectOpt) {
                    styleClass = 'bg-red-50 border-red-400 text-red-950';
                  } else {
                    styleClass = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                } else if (stealOffer?.wrongMcqIdx === idx || (stealUsed && isSelected && !isCorrectOpt)) {
                  styleClass = 'bg-red-50 border-red-300 text-red-700 opacity-60';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={
                      Boolean(resolvedState) ||
                      Boolean(stealOffer) ||
                      (stealUsed && isSelected && !isCorrectOpt)
                    }
                    onClick={() => handleSubmitMcq(idx)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <span className="font-mono text-sm font-bold w-7 h-7 rounded-md bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                      {label}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-snug pt-0.5">
                      {opt}
                    </span>
                    {resolvedState && isCorrectOpt && (
                      <Check className="w-5 h-5 text-emerald-600 ml-auto shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* QUESTION INTERFACE: True / False */}
          {card.type === 'truefalse' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {[true, false].map((val) => {
                const text = val ? 'BENAR' : 'SALAH';
                const isCorrectChoice = val === card.correctBoolean;
                const isSelected = selectedBool === val;
                let styleClass =
                  'bg-white border-slate-300 text-slate-900 hover:border-slate-900 hover:bg-slate-50';
                if (resolvedState) {
                  if (isCorrectChoice) {
                    styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (isSelected) {
                    styleClass = 'bg-red-50 border-red-400 text-red-950';
                  } else {
                    styleClass = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                } else if (stealOffer?.wrongBool === val) {
                  styleClass = 'bg-red-50 border-red-300 text-red-700 opacity-60';
                }
                return (
                  <button
                    key={text}
                    type="button"
                    disabled={Boolean(resolvedState) || Boolean(stealOffer)}
                    onClick={() => handleSubmitBool(val)}
                    className={`py-5 px-6 rounded-xl border-2 text-lg font-bold tracking-wide transition-all cursor-pointer disabled:cursor-default flex items-center justify-center gap-2 ${styleClass}`}
                  >
                    <span>{text}</span>
                    {resolvedState && isCorrectChoice && (
                      <Check className="w-5 h-5 text-emerald-600" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* QUESTION INTERFACE: Ordering */}
          {card.type === 'order' && card.orderItems && (
            <div className="space-y-4 pt-1">
              <p className="text-xs font-medium text-slate-600">
                {card.orderInstruction ?? 'Klik item secara berurutan.'}
              </p>

              {/* Selected sequence slots */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 min-h-[68px] flex flex-wrap items-center gap-2">
                {pickedOrder.length === 0 ? (
                  <span className="text-sm text-slate-400">
                    Susunan tim akan muncul di sini...
                  </span>
                ) : (
                  pickedOrder.map((item, idx) => (
                    <button
                      key={item}
                      type="button"
                      disabled={Boolean(resolvedState)}
                      onClick={() => handleToggleOrderItem(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white cursor-pointer hover:bg-slate-700 disabled:cursor-default"
                    >
                      <span className="font-mono text-xs opacity-75">{idx + 1}.</span>
                      <span>{item}</span>
                    </button>
                  ))
                )}
              </div>

              {/* Pool of items */}
              {!resolvedState && (
                <div className="flex flex-wrap gap-2">
                  {shuffledOrderPool.map((item) => {
                    const chosen = pickedOrder.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        disabled={chosen}
                        onClick={() => handleToggleOrderItem(item)}
                        className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                          chosen
                            ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-default'
                            : 'bg-white border-slate-300 text-slate-900 hover:border-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              )}

              {!resolvedState && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={pickedOrder.length !== card.orderItems.length}
                    onClick={handleSubmitOrder}
                    className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Cek Urutan
                  </button>
                  {pickedOrder.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPickedOrder([])}
                      className="text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  )}
                </div>
              )}

              {resolvedState && (
                <div className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <strong className="text-slate-900">Urutan tepat: </strong>
                  {card.orderItems.join(' → ')}
                </div>
              )}
            </div>
          )}

          {/* QUESTION INTERFACE: Calculation (Teacher Guided Whiteboard) */}
          {card.type === 'calc' && (
            <div className="space-y-4 pt-1">
              {!calcRevealed ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm text-slate-700 max-w-md">
                    Minta tim mengerjakan perhitungan di papan tulis atau kertas, lalu tampilkan langkah penyelesaian untuk mencocokkan.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCalcRevealed(true);
                      setTimerRunning(false);
                      sfx.cardFlip();
                    }}
                    className="px-4 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Tampilkan Langkah & Jawaban
                  </button>
                </div>
              ) : (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="text-xs font-semibold text-slate-500">Langkah Penyelesaian</div>
                  <ol className="space-y-1.5 font-mono text-sm text-slate-800">
                    {(card.calcSteps ?? []).map((step, i) => (
                      <li key={i}>
                        {i + 1}. {step}
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-slate-200 text-base font-bold text-emerald-800">
                    Jawaban Akhir: {card.calcAnswerLabel}
                  </div>

                  {!resolvedState && (
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <span className="text-xs font-medium text-slate-600">
                        Keputusan guru untuk {answeringTeam.name}:
                      </span>
                      <button
                        type="button"
                        onClick={() => finalize('correct')}
                        className="px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Check className="w-4 h-4" />
                        Jawaban Benar
                      </button>
                      <button
                        type="button"
                        onClick={() => finalize('wrong')}
                        className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <X className="w-4 h-4" />
                        Kurang Tepat
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Skip control before resolution */}
          {!resolvedState && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Pintasan guru: Spasi (jeda timer) · H (petunjuk){card.type === 'mcq' ? ' · 1–4 (pilih opsi)' : ''}</span>
              <button
                type="button"
                onClick={() => finalize('skipped')}
                className="font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
              >
                Lewati kartu (0 poin)
              </button>
            </div>
          )}

          {/* Post-Answer Feedback & Explanation */}
          {resolvedState && (
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                resolvedState.outcome === 'correct'
                  ? 'bg-emerald-50 border-emerald-200'
                  : resolvedState.outcome === 'wrong'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-bold text-base text-slate-900">
                  {resolvedState.outcome === 'correct'
                    ? `Benar! ${resolvedState.teamName} memperoleh +${resolvedState.awardedDelta} poin.`
                    : resolvedState.outcome === 'wrong'
                    ? resolvedState.shieldBlocked
                      ? `Kurang tepat, namun Perisai Faraday melindungi ${resolvedState.teamName} (0 poin).`
                      : `Kurang tepat (${resolvedState.awardedDelta === 0 ? '0' : resolvedState.awardedDelta} poin).`
                    : 'Kartu dilewati (0 poin).'}
                </div>
                {resolvedState.comboUnlocked && (
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-md">
                    Bonus Set Spektrum Lengkap +300 poin
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-800 leading-relaxed">
                <strong>Pembahasan: </strong>
                {card.explanation}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenLab(card.labLogFreq, card.labMedium)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-white border border-slate-300 text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4" />
                  Peragakan di Lab Gelombang
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                >
                  Lanjut ke Giliran Berikutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
