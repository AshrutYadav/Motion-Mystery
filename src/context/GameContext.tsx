import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  CoachWeights,
  CrewState,
  FeedbackEntry,
  FeedbackFeeling,
  RecommendationResult,
  RetryIntent,
  UserPreferences,
} from '../types';
import { CASE_01 } from '../data/case01';
import {
  createInitialCoachWeights,
  recommendActivity,
  updateCoachWeights,
} from '../ai/recommender';

const STORAGE_KEY = 'motion_mystery_state_v2';

interface PersistedLocalState {
  hasVisited: boolean;
  userId: string;
  nickname: string;
  preferences: UserPreferences;
  coachWeights: CoachWeights;
  feedbackHistory: FeedbackEntry[];
  completedMissionKeys: string[]; // e.g. "ch1:light-5-gentle" to prevent duplicate evidence
  crews: Record<string, CrewState>;
  activeCrewId: string | null;
  lastActiveAt: string;
  restedToday: boolean;
}

function generateId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function generateCrewCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function createDemoCrew(): CrewState {
  return {
    id: 'demo-night-owls',
    code: 'OWLS01',
    name: 'Night Owls',
    isDemo: true,
    currentChapter: 1,
    discoveredClues: {
      'c1-clue-1': {
        clueId: 'c1-clue-1',
        discoveredBy: 'Asha',
        discoveredAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        missionTitle: 'Morning Patrol',
      },
    },
    solvedChapters: [],
    selectedTheoryByChapter: {},
    members: [
      { id: 'demo-asha', nickname: 'Asha', joinedAt: '2026-12-20T09:00:00Z', cluesFound: 1 },
      { id: 'demo-kabir', nickname: 'Kabir', joinedAt: '2026-12-20T10:30:00Z', cluesFound: 0 },
      { id: 'demo-riya', nickname: 'Riya', joinedAt: '2026-12-21T08:15:00Z', cluesFound: 0 },
    ],
  };
}

function createInitialState(): PersistedLocalState {
  const demo = createDemoCrew();
  return {
    hasVisited: false,
    userId: generateId('detective'),
    nickname: 'You',
    preferences: {
      duration: 5,
      movementType: 'light',
      pace: 'gentle',
    },
    coachWeights: createInitialCoachWeights(),
    feedbackHistory: [],
    completedMissionKeys: [],
    crews: {
      [demo.id]: demo,
    },
    activeCrewId: demo.id,
    lastActiveAt: new Date().toISOString(),
    restedToday: false,
  };
}

function loadState(): PersistedLocalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as PersistedLocalState;
    if (!parsed.crews || !parsed.crews['demo-night-owls']) {
      const demo = createDemoCrew();
      parsed.crews = { ...(parsed.crews || {}), [demo.id]: demo };
    }
    if (!parsed.completedMissionKeys) {
      parsed.completedMissionKeys = [];
    }
    if (!parsed.preferences || !['light', 'bodyweight', 'seated'].includes(parsed.preferences.movementType)) {
      parsed.preferences = { duration: 5, movementType: 'light', pace: 'gentle' };
    }
    if (!parsed.coachWeights || !parsed.coachWeights.movementScores?.light) {
      parsed.coachWeights = createInitialCoachWeights();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface GameContextValue {
  hasVisited: boolean;
  completeOnboarding: () => void;
  userId: string;
  nickname: string;
  setNickname: (name: string) => void;
  activeCrew: CrewState;
  allCrews: CrewState[];
  preferences: UserPreferences;
  setPreferences: (prefs: UserPreferences) => void;
  coachWeights: CoachWeights;
  feedbackHistory: FeedbackEntry[];

  // Active mission session state
  currentRecommendation: RecommendationResult;
  activeActivity: Activity;
  pickAlternativeActivity: () => void;
  selectRecommendationFromPrefs: (prefs: UserPreferences) => void;

  // Clue & chapter actions (strictly physical-activity-gated)
  lastRevealedClueId: string | null;
  lastMissionDuplicate: boolean;
  submitActivityFeedback: (
    activity: Activity,
    feeling: FeedbackFeeling,
    retryIntent?: RetryIntent
  ) => { clueId: string | null; alreadyCompleted: boolean };
  submitTheory: (chapterId: number, theoryId: string) => { correct: boolean };
  advanceToNextChapter: () => void;

  // Crew actions (server-synced with local fallback)
  createCrew: (crewName: string, userNickname: string) => Promise<CrewState>;
  joinCrewByCode: (code: string, userNickname: string, fallbackName?: string) => Promise<CrewState>;
  switchCrew: (crewId: string) => void;
  refreshActiveCrew: () => Promise<void>;
  resetDemoCrew: () => Promise<void>;

  // Returning after a break
  needsWelcomeBack: boolean;
  dismissWelcomeBack: (restToday?: boolean) => void;
  simulateBreakForDemo: () => void;
  restedToday: boolean;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedLocalState>(() => loadState());
  const [activeActivity, setActiveActivity] = useState<Activity>(() =>
    recommendActivity(state.preferences, state.coachWeights).recommended
  );
  const [recommendationReason, setRecommendationReason] = useState<string>(() =>
    recommendActivity(state.preferences, state.coachWeights).reason
  );
  const [adaptedFromFeedback, setAdaptedFromFeedback] = useState<boolean>(
    () => recommendActivity(state.preferences, state.coachWeights).adaptedFromFeedback
  );
  const [lastRevealedClueId, setLastRevealedClueId] = useState<string | null>(null);
  const [lastMissionDuplicate, setLastMissionDuplicate] = useState<boolean>(false);
  const [needsWelcomeBack, setNeedsWelcomeBack] = useState<boolean>(() => {
    const last = new Date(state.lastActiveAt).getTime();
    const diffDays = (Date.now() - last) / (1000 * 60 * 60 * 24);
    return state.hasVisited && diffDays >= 2;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeCrew = useMemo(() => {
    if (state.activeCrewId && state.crews[state.activeCrewId]) {
      return state.crews[state.activeCrewId];
    }
    return state.crews['demo-night-owls'] || Object.values(state.crews)[0];
  }, [state.activeCrewId, state.crews]);

  const refreshActiveCrew = useCallback(async () => {
    if (!activeCrew?.code) return;
    const remote = await apiFetch<CrewState>(`/api/crews/${encodeURIComponent(activeCrew.code)}`);
    if (remote) {
      setState((prev) => ({
        ...prev,
        crews: {
          ...prev.crews,
          [remote.id]: remote,
        },
        activeCrewId: remote.id,
      }));
    }
  }, [activeCrew?.code]);

  // Sync active crew from server on mount
  useEffect(() => {
    void refreshActiveCrew();
  }, [refreshActiveCrew]);

  // Handle ?crew=CODE&name=CREWNAME invite links automatically
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const inviteCode = params.get('crew');
    const inviteName = params.get('name');
    if (inviteCode) {
      const normalized = inviteCode.trim().toUpperCase();
      void (async () => {
        const remote = await apiFetch<CrewState>(
          `/api/crews/${encodeURIComponent(normalized)}/join`,
          {
            method: 'POST',
            body: JSON.stringify({
              fallbackName: inviteName?.trim() || `Crew ${normalized}`,
              member: {
                id: state.userId,
                nickname: state.nickname || 'Detective',
                joinedAt: new Date().toISOString(),
                cluesFound: 0,
              },
            }),
          }
        );

        setState((prev) => {
          if (remote) {
            return {
              ...prev,
              hasVisited: true,
              crews: { ...prev.crews, [remote.id]: remote },
              activeCrewId: remote.id,
            };
          }
          const existing = Object.values(prev.crews).find(
            (c) => c.code.toUpperCase() === normalized
          );
          if (existing) {
            return { ...prev, activeCrewId: existing.id, hasVisited: true };
          }
          const newCrew: CrewState = {
            id: generateId('crew'),
            code: normalized,
            name: inviteName?.trim() || `Crew ${normalized}`,
            isDemo: false,
            currentChapter: 1,
            discoveredClues: {},
            solvedChapters: [],
            selectedTheoryByChapter: {},
            members: [
              {
                id: prev.userId,
                nickname: prev.nickname || 'Detective',
                joinedAt: new Date().toISOString(),
                cluesFound: 0,
              },
            ],
          };
          return {
            ...prev,
            hasVisited: true,
            crews: { ...prev.crews, [newCrew.id]: newCrew },
            activeCrewId: newCrew.id,
          };
        });
      })();
    }
  }, [state.userId, state.nickname]);

  const currentRecommendation = useMemo<RecommendationResult>(() => {
    const base = recommendActivity(state.preferences, state.coachWeights);
    return {
      recommended: activeActivity,
      alternatives: base.alternatives,
      reason: recommendationReason,
      adaptedFromFeedback,
    };
  }, [state.preferences, state.coachWeights, activeActivity, recommendationReason, adaptedFromFeedback]);

  const completeOnboarding = () => {
    setState((prev) => ({
      ...prev,
      hasVisited: true,
      lastActiveAt: new Date().toISOString(),
    }));
  };

  const setNickname = (nickname: string) => {
    const trimmed = nickname.trim() || 'You';
    setState((prev) => {
      const updatedCrews = { ...prev.crews };
      if (activeCrew && !activeCrew.isDemo) {
        updatedCrews[activeCrew.id] = {
          ...activeCrew,
          members: activeCrew.members.map((m) =>
            m.id === prev.userId ? { ...m, nickname: trimmed } : m
          ),
        };
      }
      return { ...prev, nickname: trimmed, crews: updatedCrews };
    });
  };

  const setPreferences = (preferences: UserPreferences) => {
    setState((prev) => ({ ...prev, preferences }));
  };

  const selectRecommendationFromPrefs = (prefs: UserPreferences) => {
    const result = recommendActivity(prefs, state.coachWeights);
    setState((prev) => ({ ...prev, preferences: prefs, restedToday: false }));
    setActiveActivity(result.recommended);
    setRecommendationReason(result.reason);
    setAdaptedFromFeedback(result.adaptedFromFeedback);
  };

  const pickAlternativeActivity = () => {
    const result = recommendActivity(state.preferences, state.coachWeights, activeActivity.id);
    setActiveActivity(result.recommended);
    setRecommendationReason(
      `Switched to an alternative ${result.recommended.duration}-minute ${result.recommended.movementType} activity.`
    );
    setAdaptedFromFeedback(result.adaptedFromFeedback);
  };

  const submitActivityFeedback = (
    activity: Activity,
    feeling: FeedbackFeeling,
    retryIntent?: RetryIntent
  ): { clueId: string | null; alreadyCompleted: boolean } => {
    const nextWeights = updateCoachWeights(state.coachWeights, {
      activityId: activity.id,
      duration: activity.duration,
      movementType: activity.movementType,
      pace: activity.pace,
      feeling,
      retryIntent,
    });

    const newEntry: FeedbackEntry = {
      id: generateId('fb'),
      activityId: activity.id,
      duration: activity.duration,
      movementType: activity.movementType,
      pace: activity.pace,
      feeling,
      retryIntent,
      timestamp: new Date().toISOString(),
    };

    const missionKey = `${activeCrew.id}:ch${activeCrew.currentChapter}:${activity.id}`;
    const alreadyCompleted = state.completedMissionKeys.includes(missionKey);

    const chapter = CASE_01.chapters.find((c) => c.id === activeCrew.currentChapter);
    const nextClue = !alreadyCompleted
      ? chapter?.clues.find((cl) => !activeCrew.discoveredClues[cl.id])
      : undefined;

    const discovererName =
      state.nickname && state.nickname !== 'You'
        ? state.nickname
        : activeCrew.isDemo
        ? 'You (Guest)'
        : state.nickname;

    setState((prev) => {
      const crew = prev.crews[activeCrew.id];
      const updatedClues = { ...crew.discoveredClues };
      let updatedMembers = crew.members;

      if (nextClue && !updatedClues[nextClue.id]) {
        updatedClues[nextClue.id] = {
          clueId: nextClue.id,
          discoveredBy: discovererName,
          discoveredAt: new Date().toISOString(),
          missionTitle: activity.missionName,
        };

        const existingMember = crew.members.find((m) => m.id === prev.userId);
        if (existingMember) {
          updatedMembers = crew.members.map((m) =>
            m.id === prev.userId ? { ...m, cluesFound: m.cluesFound + 1 } : m
          );
        } else {
          updatedMembers = [
            ...crew.members,
            {
              id: prev.userId,
              nickname: discovererName,
              joinedAt: new Date().toISOString(),
              cluesFound: 1,
            },
          ];
        }
      }

      return {
        ...prev,
        coachWeights: nextWeights,
        feedbackHistory: [newEntry, ...prev.feedbackHistory].slice(0, 30),
        completedMissionKeys: alreadyCompleted
          ? prev.completedMissionKeys
          : [...prev.completedMissionKeys, missionKey],
        lastActiveAt: new Date().toISOString(),
        restedToday: false,
        crews: {
          ...prev.crews,
          [crew.id]: {
            ...crew,
            discoveredClues: updatedClues,
            members: updatedMembers,
          },
        },
      };
    });

    if (nextClue) {
      setLastRevealedClueId(nextClue.id);
      setLastMissionDuplicate(false);
      // Persist shared clue to server
      void apiFetch<CrewState>(`/api/crews/${encodeURIComponent(activeCrew.code)}/clues`, {
        method: 'POST',
        body: JSON.stringify({
          clueId: nextClue.id,
          discoveredBy: discovererName,
          missionTitle: activity.missionName,
          userId: state.userId,
        }),
      });
      return { clueId: nextClue.id, alreadyCompleted: false };
    }

    setLastRevealedClueId(null);
    setLastMissionDuplicate(alreadyCompleted);
    return { clueId: null, alreadyCompleted };
  };

  const submitTheory = (chapterId: number, theoryId: string): { correct: boolean } => {
    const chapter = CASE_01.chapters.find((c) => c.id === chapterId);
    const chosen = chapter?.theories.find((t) => t.id === theoryId);
    const isCorrect = Boolean(chosen?.isCorrect);

    if (isCorrect) {
      setState((prev) => {
        const crew = prev.crews[activeCrew.id];
        const solvedSet = new Set(crew.solvedChapters);
        solvedSet.add(chapterId);
        return {
          ...prev,
          crews: {
            ...prev.crews,
            [crew.id]: {
              ...crew,
              solvedChapters: Array.from(solvedSet),
              selectedTheoryByChapter: {
                ...crew.selectedTheoryByChapter,
                [chapterId]: theoryId,
              },
            },
          },
        };
      });

      void apiFetch<CrewState>(`/api/crews/${encodeURIComponent(activeCrew.code)}/theory`, {
        method: 'POST',
        body: JSON.stringify({ chapterId, theoryId }),
      });
    }

    return { correct: isCorrect };
  };

  const advanceToNextChapter = () => {
    setState((prev) => {
      const crew = prev.crews[activeCrew.id];
      const nextChapter = Math.min(4, crew.currentChapter + 1);
      return {
        ...prev,
        crews: {
          ...prev.crews,
          [crew.id]: {
            ...crew,
            currentChapter: nextChapter,
          },
        },
      };
    });

    void apiFetch<CrewState>(`/api/crews/${encodeURIComponent(activeCrew.code)}/advance`, {
      method: 'POST',
    });
  };

  const createCrew = async (crewName: string, userNickname: string): Promise<CrewState> => {
    const code = generateCrewCode();
    const cleanNick = userNickname.trim() || 'Detective';
    const member = {
      id: state.userId,
      nickname: cleanNick,
      joinedAt: new Date().toISOString(),
      cluesFound: 0,
    };

    const remote = await apiFetch<CrewState>('/api/crews', {
      method: 'POST',
      body: JSON.stringify({
        id: generateId('crew'),
        code,
        name: crewName.trim() || 'Mystery Crew',
        member,
      }),
    });

    const newCrew: CrewState = remote || {
      id: generateId('crew'),
      code,
      name: crewName.trim() || 'Mystery Crew',
      isDemo: false,
      currentChapter: 1,
      discoveredClues: {},
      solvedChapters: [],
      selectedTheoryByChapter: {},
      members: [member],
    };

    setState((prev) => ({
      ...prev,
      hasVisited: true,
      nickname: cleanNick,
      crews: { ...prev.crews, [newCrew.id]: newCrew },
      activeCrewId: newCrew.id,
    }));

    return newCrew;
  };

  const joinCrewByCode = async (
    code: string,
    userNickname: string,
    fallbackName?: string
  ): Promise<CrewState> => {
    const normalized = code.trim().toUpperCase();
    const cleanNick = userNickname.trim() || 'Detective';
    const member = {
      id: state.userId,
      nickname: cleanNick,
      joinedAt: new Date().toISOString(),
      cluesFound: 0,
    };

    const remote = await apiFetch<CrewState>(
      `/api/crews/${encodeURIComponent(normalized)}/join`,
      {
        method: 'POST',
        body: JSON.stringify({
          fallbackName: fallbackName?.trim() || `Crew ${normalized}`,
          member,
        }),
      }
    );

    if (remote) {
      setState((prev) => ({
        ...prev,
        hasVisited: true,
        nickname: cleanNick,
        crews: { ...prev.crews, [remote.id]: remote },
        activeCrewId: remote.id,
      }));
      return remote;
    }

    const existing = Object.values(state.crews).find(
      (c) => c.code.toUpperCase() === normalized
    );

    if (existing) {
      const hasMember = existing.members.some((m) => m.id === state.userId);
      const updatedCrew: CrewState = {
        ...existing,
        members: hasMember
          ? existing.members.map((m) =>
              m.id === state.userId ? { ...m, nickname: cleanNick } : m
            )
          : [...existing.members, member],
      };

      setState((prev) => ({
        ...prev,
        hasVisited: true,
        nickname: cleanNick,
        crews: { ...prev.crews, [updatedCrew.id]: updatedCrew },
        activeCrewId: updatedCrew.id,
      }));
      return updatedCrew;
    }

    const newCrew: CrewState = {
      id: generateId('crew'),
      code: normalized,
      name: fallbackName?.trim() || `Crew ${normalized}`,
      isDemo: false,
      currentChapter: 1,
      discoveredClues: {},
      solvedChapters: [],
      selectedTheoryByChapter: {},
      members: [member],
    };

    setState((prev) => ({
      ...prev,
      hasVisited: true,
      nickname: cleanNick,
      crews: { ...prev.crews, [newCrew.id]: newCrew },
      activeCrewId: newCrew.id,
    }));
    return newCrew;
  };

  const switchCrew = (crewId: string) => {
    if (!state.crews[crewId]) return;
    setState((prev) => ({ ...prev, activeCrewId: crewId, hasVisited: true }));
  };

  const resetDemoCrew = async () => {
    const remote = await apiFetch<CrewState>('/api/crews/OWLS01/reset', { method: 'POST' });
    const freshDemo = remote || createDemoCrew();
    setState((prev) => ({
      ...prev,
      completedMissionKeys: prev.completedMissionKeys.filter((k) => !k.startsWith(`${freshDemo.id}:`)),
      crews: { ...prev.crews, [freshDemo.id]: freshDemo },
      activeCrewId: freshDemo.id,
    }));
  };

  const dismissWelcomeBack = (restToday = false) => {
    setNeedsWelcomeBack(false);
    setState((prev) => ({
      ...prev,
      lastActiveAt: new Date().toISOString(),
      restedToday: restToday,
    }));
  };

  const simulateBreakForDemo = () => {
    setNeedsWelcomeBack(true);
  };

  const value: GameContextValue = {
    hasVisited: state.hasVisited,
    completeOnboarding,
    userId: state.userId,
    nickname: state.nickname,
    setNickname,
    activeCrew,
    allCrews: Object.values(state.crews),
    preferences: state.preferences,
    setPreferences,
    coachWeights: state.coachWeights,
    feedbackHistory: state.feedbackHistory,
    currentRecommendation,
    activeActivity,
    pickAlternativeActivity,
    selectRecommendationFromPrefs,
    lastRevealedClueId,
    lastMissionDuplicate,
    submitActivityFeedback,
    submitTheory,
    advanceToNextChapter,
    createCrew,
    joinCrewByCode,
    switchCrew,
    refreshActiveCrew,
    resetDemoCrew,
    needsWelcomeBack,
    dismissWelcomeBack,
    simulateBreakForDemo,
    restedToday: state.restedToday,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
