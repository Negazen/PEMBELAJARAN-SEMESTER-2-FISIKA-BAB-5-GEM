export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';
export type ActiveView =
  | 'pendahuluan'
  | 'inti'
  | 'icebreaking'
  | 'turnamen'
  | 'penutupan'
  | 'pr'
  | 'lab';
export type GameMode = 'duel' | 'buzz';

export type SubbabId = 'A' | 'B' | 'C' | 'D';
export type CardDifficulty = 'Dasar' | 'Menengah' | 'HOTS';
export type CardQuestionType = 'mcq' | 'order' | 'truefalse' | 'calc';

export type ActionCardId = 'double' | 'pass' | 'shield' | 'hint';

export interface SubbabMeta {
  id: SubbabId;
  shortTitle: string;
  fullTitle: string;
  bookPages: string;
  accentHex: string;
  softBg: string;
  borderClass: string;
  textClass: string;
  badgeBg: string;
  solidBtn: string;
  defaultLogFreq: number;
}

export interface ActionCardDef {
  id: ActionCardId;
  name: string;
  shortRule: string;
  accentClass: string;
}

export interface PhysicsCard {
  id: string;
  code: string;
  subbab: SubbabId;
  difficulty: CardDifficulty;
  points: 100 | 200 | 300;
  type: CardQuestionType;
  title: string;
  prompt: string;
  sourceRef: string;
  formula?: string;
  hint: string;
  explanation: string;
  labLogFreq?: number;
  labMedium?: 'vacuum' | 'water' | 'glass';
  // For MCQ
  options?: string[];
  correctIndex?: number;
  // For Order (Urutkan)
  orderItems?: string[]; // Stored in CORRECT order; UI shuffles deterministically/on open
  orderInstruction?: string;
  // For True/False
  correctBoolean?: boolean;
  // For Calculation (Hitung)
  calcAnswerLabel?: string;
  calcSteps?: string[];
  calcNumericHint?: string;
}

export interface Team {
  id: string;
  name: string;
  colorHex: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  combosEarned: number;
  collectedSubbab: SubbabId[];
  actions: Record<ActionCardId, number>;
  shieldActive: boolean;
  doubleActive: boolean;
}

export interface RoundLogItem {
  cardId: string;
  cardCode: string;
  cardTitle: string;
  subbab: SubbabId;
  points: number;
  teamId: string;
  teamName: string;
  outcome: 'correct' | 'wrong' | 'skipped' | 'shielded';
  awardedDelta: number;
  note?: string;
}

export interface GameConfig {
  mode: GameMode;
  teamCount: 2 | 3 | 4;
  teamNames: string[];
  cardsPerCategory: 2 | 3 | 4;
  timerSeconds: 0 | 30 | 45 | 60;
  penaltyOnWrong: boolean;
}

export interface SavedMatchState {
  config: GameConfig;
  teams: Team[];
  deckIds: string[];
  playedCardIds: string[];
  currentTurnIndex: number;
  roundLog: RoundLogItem[];
  screen: GameScreen;
  savedAt: string;
}
