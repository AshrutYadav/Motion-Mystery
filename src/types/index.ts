export type DurationOption = 3 | 5 | 10;
export type MovementType = 'light' | 'bodyweight' | 'seated';
export type PacePreference = 'gentle' | 'usual';
export type IntensityLevel = 'Very Light' | 'Light' | 'Moderate Beginner';
export type FeedbackFeeling = 'enjoyed' | 'okay' | 'too_difficult';
export type RetryIntent = 'yes' | 'maybe' | 'no';

export interface Activity {
  id: string;
  title: string;
  missionName: string;
  duration: DurationOption;
  repetitions?: string;
  movementType: MovementType;
  pace: PacePreference;
  difficulty: 1 | 2 | 3; // 1 = Gentle beginner, 2 = Steady beginner, 3 = Active beginner
  intensity: IntensityLevel;
  spaceRequired: string;
  equipment: string;
  summary: string;
  instructions: string[];
  alternatives: string[];
  completionCriteria: string;
  safetyGuidance: string;
  clueCategory: string;
}

export interface Clue {
  id: string;
  chapterId: number;
  order: number;
  title: string;
  category: string;
  text: string;
  whyItMatters: string;
}

export interface ChapterHints {
  subtle: string;
  guided: string;
  strong: string;
}

export interface TheoryOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface Chapter {
  id: number;
  numberLabel: string;
  title: string;
  intro: string;
  question: string;
  clues: Clue[];
  hints: ChapterHints;
  theories: TheoryOption[];
  correctExplanation: string;
  incorrectHint: string;
  completionPreview: string;
}

export interface CaseData {
  id: string;
  caseNumber: string;
  title: string;
  premise: string;
  chapters: Chapter[];
  finalSummary: string;
}

export interface DiscoveredClueRecord {
  clueId: string;
  discoveredBy: string;
  discoveredAt: string;
  missionTitle?: string;
}

export interface CrewMember {
  id: string;
  nickname: string;
  joinedAt: string;
  cluesFound: number;
}

export interface CrewState {
  id: string;
  code: string;
  name: string;
  isDemo: boolean;
  currentChapter: number; // 1, 2, 3, or 4 (solved)
  discoveredClues: Record<string, DiscoveredClueRecord>;
  solvedChapters: number[];
  selectedTheoryByChapter: Record<number, string>;
  members: CrewMember[];
}

export interface UserPreferences {
  duration: DurationOption;
  movementType: MovementType;
  pace: PacePreference;
}

export interface FeedbackEntry {
  id: string;
  activityId: string;
  duration: DurationOption;
  movementType: MovementType;
  pace: PacePreference;
  feeling: FeedbackFeeling;
  retryIntent?: RetryIntent;
  timestamp: string;
}

export interface CoachWeights {
  movementScores: Record<MovementType, number>;
  durationScores: Record<DurationOption, number>;
  paceScores: Record<PacePreference, number>;
  activityScores: Record<string, number>;
  dislikedActivityIds: string[];
  totalFeedbackCount: number;
  lastAdjustmentReason: string | null;
}

export interface RecommendationResult {
  recommended: Activity;
  alternatives: Activity[];
  reason: string;
  adaptedFromFeedback: boolean;
}
