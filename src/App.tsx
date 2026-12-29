import { useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CardModal } from './components/CardModal';
import { GameBoard } from './components/GameBoard';
import { IcebreakingView } from './components/IcebreakingView';
import { IntiEksperimenView } from './components/IntiEksperimenView';
import { PendahuluanView } from './components/PendahuluanView';
import { PenutupanView } from './components/PenutupanView';
import { PrProjekView } from './components/PrProjekView';
import { SetupScreen } from './components/SetupScreen';
import { SpectrumLab } from './components/SpectrumLab';
import { VictoryScreen } from './components/VictoryScreen';
import { ALL_CARDS, buildGameDeck, TEAM_PALETTE } from './data/cards';
import {
  ActionCardId,
  ActiveView,
  GameConfig,
  GameScreen,
  PhysicsCard,
  RoundLogItem,
  Team,
} from './types/game';
import { sfx } from './utils/audio';
import { clearMatch, loadMatch, loadMuted, saveMatch, saveMuted } from './utils/storage';

const DEFAULT_CONFIG: GameConfig = {
  mode: 'duel',
  teamCount: 2,
  teamNames: ['Tim Maxwell', 'Tim Hertz'],
  cardsPerCategory: 3,
  timerSeconds: 45,
  penaltyOnWrong: false,
};

function createTeams(config: GameConfig): Team[] {
  return Array.from({ length: config.teamCount }).map((_, idx) => ({
    id: `team-${idx + 1}`,
    name: config.teamNames[idx]?.trim() || TEAM_PALETTE[idx]?.name || `Tim ${idx + 1}`,
    colorHex: TEAM_PALETTE[idx]?.colorHex ?? '#0f172a',
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    combosEarned: 0,
    collectedSubbab: [],
    actions: {
      double: 1,
      pass: 1,
      shield: 1,
      hint: 1,
    },
    shieldActive: false,
    doubleActive: false,
  }));
}

export default function App() {
  const saved = useMemo(() => loadMatch(), []);
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [view, setView] = useState<ActiveView>('pendahuluan');
  const [previousView, setPreviousView] = useState<ActiveView>('pendahuluan');
  const [config, setConfig] = useState<GameConfig>(saved?.config ?? DEFAULT_CONFIG);
  const [teams, setTeams] = useState<Team[]>(saved?.teams ?? []);
  const [deckIds, setDeckIds] = useState<string[]>(saved?.deckIds ?? []);
  const [playedCardIds, setPlayedCardIds] = useState<string[]>(saved?.playedCardIds ?? []);
  const [currentTurnIndex, setCurrentTurnIndex] = useState<number>(saved?.currentTurnIndex ?? 0);
  const [roundLog, setRoundLog] = useState<RoundLogItem[]>(saved?.roundLog ?? []);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [muted, setMuted] = useState<boolean>(() => {
    const m = loadMuted();
    sfx.muted = m;
    return m;
  });
  const [labPreset, setLabPreset] = useState<{
    logFreq: number;
    medium: 'vacuum' | 'water' | 'glass';
    key: number;
  }>({ logFreq: 14.7, medium: 'vacuum', key: 0 });

  const deck = useMemo(
    () =>
      deckIds
        .map((id) => ALL_CARDS.find((c) => c.id === id))
        .filter((c): c is PhysicsCard => Boolean(c)),
    [deckIds]
  );

  const activeCard = useMemo(
    () => (activeCardId ? ALL_CARDS.find((c) => c.id === activeCardId) ?? null : null),
    [activeCardId]
  );

  const hasSavedActiveMatch =
    screen === 'TITLE_MENU' &&
    teams.length > 0 &&
    deckIds.length > 0 &&
    playedCardIds.length < deckIds.length;

  // Persist active match changes to localStorage
  useEffect(() => {
    if (teams.length === 0 || deckIds.length === 0) return;
    saveMatch({
      config,
      teams,
      deckIds,
      playedCardIds,
      currentTurnIndex,
      roundLog,
      screen,
      savedAt: new Date().toISOString(),
    });
  }, [config, teams, deckIds, playedCardIds, currentTurnIndex, roundLog, screen]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sfx.muted = next;
    saveMuted(next);
  };

  const handleStartGame = (customConfig?: GameConfig) => {
    const cfg = customConfig ?? config;
    const newDeck = buildGameDeck(cfg.cardsPerCategory);
    const newTeams = createTeams(cfg);
    setConfig(cfg);
    setDeckIds(newDeck.map((c) => c.id));
    setTeams(newTeams);
    setPlayedCardIds([]);
    setCurrentTurnIndex(0);
    setRoundLog([]);
    setActiveCardId(null);
    setScreen('PLAYING');
    setView('turnamen');
    sfx.cardFlip();
  };

  const handleResumeMatch = () => {
    setScreen('PLAYING');
    setView('turnamen');
    sfx.click();
  };

  const handleResetToMenu = () => {
    setActiveCardId(null);
    setScreen('TITLE_MENU');
    setView('turnamen');
    sfx.click();
  };

  const handlePlayAgainSameTeams = () => {
    handleStartGame(config);
  };

  const handleNewSetup = () => {
    clearMatch();
    setTeams([]);
    setDeckIds([]);
    setPlayedCardIds([]);
    setRoundLog([]);
    setActiveCardId(null);
    setScreen('TITLE_MENU');
    setView('turnamen');
    sfx.click();
  };

  const handleUseAction = (teamId: string, actionId: ActionCardId) => {
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== teamId) return t;
        if ((t.actions[actionId] ?? 0) <= 0) return t;
        return {
          ...t,
          actions: { ...t.actions, [actionId]: t.actions[actionId] - 1 },
          doubleActive: actionId === 'double' ? true : t.doubleActive,
          shieldActive: actionId === 'shield' ? true : t.shieldActive,
        };
      })
    );
  };

  const handlePassToTeam = (
    fromTeamId: string,
    toTeamId: string
  ): { blocked: boolean } => {
    const target = teams.find((t) => t.id === toTeamId);
    const blocked = Boolean(target?.shieldActive);

    setTeams((prev) =>
      prev.map((t) => {
        if (t.id === fromTeamId) {
          return {
            ...t,
            actions: { ...t.actions, pass: Math.max(0, t.actions.pass - 1) },
          };
        }
        if (t.id === toTeamId && blocked) {
          // Shield absorbs the Oper Soal attack!
          return { ...t, shieldActive: false };
        }
        return t;
      })
    );

    return { blocked };
  };

  const handleResolveCard = (payload: {
    answeringTeamId: string;
    outcome: 'correct' | 'wrong' | 'skipped';
    doubleMultiplier: boolean;
    note?: string;
  }) => {
    if (!activeCard) return;
    const card = activeCard;
    const answeringTeam = teams.find((t) => t.id === payload.answeringTeamId);
    if (!answeringTeam) return;

    let awardedDelta = 0;
    let finalOutcome: RoundLogItem['outcome'] = payload.outcome;

    if (payload.outcome === 'correct') {
      const mult = payload.doubleMultiplier ? 2 : 1;
      const alreadyHas = answeringTeam.collectedSubbab.includes(card.subbab);
      const comboNow = !alreadyHas && answeringTeam.collectedSubbab.length === 3;
      awardedDelta = card.points * mult + (comboNow ? 300 : 0);
    } else if (payload.outcome === 'wrong') {
      if (answeringTeam.shieldActive) {
        awardedDelta = 0;
        finalOutcome = 'shielded';
      } else {
        awardedDelta = config.penaltyOnWrong ? -Math.round(card.points * 0.5) : 0;
      }
    }

    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== payload.answeringTeamId) return t;
        const nextSubbab =
          payload.outcome === 'correct' && !t.collectedSubbab.includes(card.subbab)
            ? [...t.collectedSubbab, card.subbab]
            : t.collectedSubbab;
        const completedSet =
          payload.outcome === 'correct' &&
          !t.collectedSubbab.includes(card.subbab) &&
          nextSubbab.length === 4;

        return {
          ...t,
          score: t.score + awardedDelta,
          correctCount: payload.outcome === 'correct' ? t.correctCount + 1 : t.correctCount,
          wrongCount: payload.outcome === 'wrong' ? t.wrongCount + 1 : t.wrongCount,
          collectedSubbab: nextSubbab,
          combosEarned: completedSet ? t.combosEarned + 1 : t.combosEarned,
          doubleActive: false,
          shieldActive:
            payload.outcome === 'wrong' && t.shieldActive ? false : t.shieldActive,
        };
      })
    );

    setPlayedCardIds((prev) => (prev.includes(card.id) ? prev : [...prev, card.id]));
    setRoundLog((prev) => [
      ...prev,
      {
        cardId: card.id,
        cardCode: card.code,
        cardTitle: card.title,
        subbab: card.subbab,
        points: card.points,
        teamId: answeringTeam.id,
        teamName: answeringTeam.name,
        outcome: finalOutcome,
        awardedDelta,
        note: payload.note,
      },
    ]);
  };

  const handleCloseCardModal = () => {
    const wasPlayed = activeCardId ? playedCardIds.includes(activeCardId) : false;
    setActiveCardId(null);

    if (wasPlayed) {
      if (playedCardIds.length >= deckIds.length && deckIds.length > 0) {
        setScreen('GAME_OVER');
        setView('turnamen');
        sfx.victory();
      } else if (config.mode === 'duel') {
        setCurrentTurnIndex((i) => (i + 1) % teams.length);
      }
    }
  };

  const handleAdjustScore = (teamId: string, delta: number) => {
    sfx.click();
    setTeams((prev) =>
      prev.map((t) => (t.id === teamId ? { ...t, score: t.score + delta } : t))
    );
  };

  const handleSkipTurn = () => {
    sfx.click();
    setCurrentTurnIndex((i) => (i + 1) % teams.length);
  };

  const handleToggleDouble = (teamId: string) => {
    sfx.actionUse();
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== teamId) return t;
        if (t.doubleActive) {
          // Cancel armed double and return card to hand
          return {
            ...t,
            doubleActive: false,
            actions: { ...t.actions, double: t.actions.double + 1 },
          };
        }
        if (t.actions.double <= 0) return t;
        return {
          ...t,
          doubleActive: true,
          actions: { ...t.actions, double: t.actions.double - 1 },
        };
      })
    );
  };

  const handleEndGame = () => {
    setActiveCardId(null);
    setScreen('GAME_OVER');
    setView('turnamen');
    sfx.victory();
  };

  const navigateTo = (next: ActiveView) => {
    if (next === 'lab' && view !== 'lab') {
      setPreviousView(view);
    }
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLabWithPreset = (logFreq = 14.7, medium: 'vacuum' | 'water' | 'glass' = 'vacuum') => {
    if (view !== 'lab') {
      setPreviousView(view);
    }
    setActiveCardId(null);
    setLabPreset((prev) => ({ logFreq, medium, key: prev.key + 1 }));
    setView('lab');
    sfx.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backFromLabLabel =
    previousView === 'pendahuluan'
      ? 'Kembali ke Pendahuluan'
      : previousView === 'inti'
      ? 'Kembali ke Inti (Eksperimen)'
      : previousView === 'icebreaking'
      ? 'Kembali ke Icebreaking'
      : previousView === 'penutupan'
      ? 'Kembali ke Penutupan'
      : previousView === 'pr'
      ? 'Kembali ke PR & Projek'
      : 'Kembali ke Turnamen Kartu';

  return (
    <div className="min-h-screen flex flex-col lab-grid-surface">
      {/* Top Bar Contract: [1-line Brand] — [nav links] — [1 primary action] */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigateTo('pendahuluan')}
            className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Spektra Duel
          </button>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600">
            {(
              [
                { id: 'pendahuluan', label: 'Pendahuluan' },
                { id: 'inti', label: 'Inti' },
                { id: 'icebreaking', label: 'Icebreaking' },
                { id: 'turnamen', label: 'Turnamen' },
                { id: 'penutupan', label: 'Penutupan' },
                { id: 'pr', label: 'PR & Projek' },
              ] as { id: ActiveView; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  view === item.id
                    ? 'text-slate-900 underline underline-offset-8 decoration-2'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                view === 'lab'
                  ? navigateTo(previousView === 'lab' ? 'inti' : previousView)
                  : openLabWithPreset(14.7, 'vacuum')
              }
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'lab'
                  ? 'bg-sky-700 text-white hover:bg-sky-800'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {view === 'lab' ? 'Tutup Lab' : 'Lab Gelombang'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile View Switcher */}
      <div className="md:hidden px-4 pt-3 flex items-center gap-2 overflow-x-auto">
        {(
          [
            { id: 'pendahuluan', label: 'Pendahuluan' },
            { id: 'inti', label: 'Inti' },
            { id: 'icebreaking', label: 'Icebreaking' },
            { id: 'turnamen', label: 'Turnamen' },
            { id: 'penutupan', label: 'Penutupan' },
            { id: 'pr', label: 'PR & Projek' },
            { id: 'lab', label: 'Lab' },
          ] as { id: ActiveView; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigateTo(item.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
              view === item.id
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'lab' ? (
          <SpectrumLab
            key={labPreset.key}
            initialLogFreq={labPreset.logFreq}
            initialMedium={labPreset.medium}
            backLabel={backFromLabLabel}
            onBackToBoard={() => navigateTo(previousView === 'lab' ? 'inti' : previousView)}
          />
        ) : view === 'pendahuluan' ? (
          <PendahuluanView
            onGoToInti={() => navigateTo('inti')}
            onOpenLab={() => openLabWithPreset(14.7, 'vacuum')}
          />
        ) : view === 'inti' ? (
          <IntiEksperimenView
            onOpenLab={openLabWithPreset}
            onGoToIcebreaking={() => navigateTo('icebreaking')}
          />
        ) : view === 'icebreaking' ? (
          <IcebreakingView onGoToTurnamen={() => navigateTo('turnamen')} />
        ) : view === 'penutupan' ? (
          <PenutupanView onGoToPr={() => navigateTo('pr')} />
        ) : view === 'pr' ? (
          <PrProjekView
            onBackToStart={() => navigateTo('pendahuluan')}
            onBackToGame={() => navigateTo('turnamen')}
          />
        ) : screen === 'TITLE_MENU' ? (
          <SetupScreen
            config={config}
            hasSavedMatch={hasSavedActiveMatch}
            savedMatchInfo={`${playedCardIds.length}/${deckIds.length} kartu · ${teams.length} tim`}
            onChangeConfig={setConfig}
            onStartGame={() => handleStartGame()}
            onResumeMatch={handleResumeMatch}
            onOpenLab={() => openLabWithPreset(14.7, 'vacuum')}
          />
        ) : screen === 'PLAYING' ? (
          <GameBoard
            mode={config.mode}
            teams={teams}
            activeTeamIndex={currentTurnIndex}
            deck={deck}
            playedCardIds={playedCardIds}
            roundLog={roundLog}
            onSelectCard={(card) => {
              sfx.cardFlip();
              setActiveCardId(card.id);
            }}
            onAdjustScore={handleAdjustScore}
            onSkipTurn={handleSkipTurn}
            onEndGame={handleEndGame}
            onOpenSetup={handleResetToMenu}
            onToggleDouble={handleToggleDouble}
          />
        ) : (
          <VictoryScreen
            teams={teams}
            roundLog={roundLog}
            onPlayAgain={handlePlayAgainSameTeams}
            onNewSetup={handleNewSetup}
            onGoToPenutupan={() => navigateTo('penutupan')}
          />
        )}
      </main>

      {/* Quiet Footer with Sound Control */}
      <footer className="border-t border-slate-200 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Materi mengacu pada Fisika SMA/MA Kelas XII Bab 5 (Kemendikbudristek, 2022)
          </span>
          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            {muted ? 'Suara Nonaktif' : 'Suara Aktif'}
          </button>
        </div>
      </footer>

      {/* Active Card Challenge Modal */}
      {activeCard && screen === 'PLAYING' && view === 'turnamen' && (
        <CardModal
          card={activeCard}
          mode={config.mode}
          teams={teams}
          activeTeamIndex={currentTurnIndex}
          timerSeconds={config.timerSeconds}
          penaltyOnWrong={config.penaltyOnWrong}
          onUseAction={handleUseAction}
          onPassToTeam={handlePassToTeam}
          onResolve={handleResolveCard}
          onOpenLab={openLabWithPreset}
          onClose={handleCloseCardModal}
        />
      )}
    </div>
  );
}
