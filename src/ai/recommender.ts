import {
  CoachWeights,
  FeedbackEntry,
  RecommendationResult,
  UserPreferences,
} from '../types';
import { ACTIVITIES } from '../data/activities';

export function createInitialCoachWeights(): CoachWeights {
  return {
    movementScores: {
      light: 1.0,
      bodyweight: 1.0,
      seated: 1.0,
    },
    durationScores: {
      3: 1.0,
      5: 1.0,
      10: 1.0,
    },
    paceScores: {
      gentle: 1.0,
      usual: 1.0,
    },
    activityScores: {},
    dislikedActivityIds: [],
    totalFeedbackCount: 0,
    lastAdjustmentReason: null,
  };
}

/**
 * Rule-based Adaptive Activity Coach:
 * Updates local preference weights for movement category, duration, pace, and specific activities
 * based on user feedback ("enjoyed", "okay", "too_difficult") and retry intent ("yes", "maybe", "no").
 */
export function updateCoachWeights(
  current: CoachWeights,
  entry: Omit<FeedbackEntry, 'id' | 'timestamp'>
): CoachWeights {
  const next: CoachWeights = {
    movementScores: { ...current.movementScores },
    durationScores: { ...current.durationScores },
    paceScores: { ...current.paceScores },
    activityScores: { ...current.activityScores },
    dislikedActivityIds: [...(current.dislikedActivityIds || [])],
    totalFeedbackCount: current.totalFeedbackCount + 1,
    lastAdjustmentReason: current.lastAdjustmentReason,
  };

  const prevActivityScore = next.activityScores[entry.activityId] ?? 0;

  if (entry.feeling === 'enjoyed') {
    next.movementScores[entry.movementType] = Math.min(2.5, next.movementScores[entry.movementType] + 0.25);
    next.durationScores[entry.duration] = Math.min(2.5, next.durationScores[entry.duration] + 0.25);
    next.paceScores[entry.pace] = Math.min(2.5, next.paceScores[entry.pace] + 0.2);
    next.activityScores[entry.activityId] = Math.min(3.0, prevActivityScore + 0.8);
    next.dislikedActivityIds = next.dislikedActivityIds.filter((id) => id !== entry.activityId);
    next.lastAdjustmentReason = `Learned you enjoyed ${entry.duration}-min ${entry.movementType} sessions.`;
  } else if (entry.feeling === 'okay') {
    next.activityScores[entry.activityId] = prevActivityScore + 0.15;
    next.lastAdjustmentReason = `Kept a balanced mix based on your steady feedback.`;
  } else if (entry.feeling === 'too_difficult') {
    next.paceScores.gentle = Math.min(3.0, next.paceScores.gentle + 0.55);
    next.paceScores.usual = Math.max(0.3, next.paceScores.usual - 0.45);
    next.durationScores[3] = Math.min(2.8, next.durationScores[3] + 0.45);
    if (entry.duration === 10) {
      next.durationScores[10] = Math.max(0.3, next.durationScores[10] - 0.45);
      next.durationScores[5] = Math.min(2.5, next.durationScores[5] + 0.2);
    }
    next.activityScores[entry.activityId] = Math.max(-3.0, prevActivityScore - 1.5);
    if (!next.dislikedActivityIds.includes(entry.activityId)) {
      next.dislikedActivityIds.push(entry.activityId);
    }
    next.lastAdjustmentReason = `Adjusted toward gentler, shorter activities after your last session felt too difficult.`;
  }

  if (entry.retryIntent === 'no') {
    next.activityScores[entry.activityId] = Math.max(-3.5, (next.activityScores[entry.activityId] ?? 0) - 2.0);
    if (!next.dislikedActivityIds.includes(entry.activityId)) {
      next.dislikedActivityIds.push(entry.activityId);
    }
    next.lastAdjustmentReason = `Noted to avoid repeating that activity and suggest alternatives instead.`;
  } else if (entry.retryIntent === 'yes') {
    next.activityScores[entry.activityId] = Math.min(3.5, (next.activityScores[entry.activityId] ?? 0) + 0.4);
    next.dislikedActivityIds = next.dislikedActivityIds.filter((id) => id !== entry.activityId);
  }

  return next;
}

/**
 * Scores and ranks physical activities given user preferences + learned rule-based weights.
 */
export function recommendActivity(
  prefs: UserPreferences,
  weights: CoachWeights,
  excludeActivityId?: string
): RecommendationResult {
  const scored = ACTIVITIES.map((activity) => {
    let score = 0;

    // 1. Direct user preference alignment
    if (activity.movementType === prefs.movementType) score += 6.0;
    if (activity.duration === prefs.duration) score += 4.5;
    else if (activity.duration < prefs.duration) score += 1.5; // Favor shorter if not exact
    else score -= 1.0;

    if (activity.pace === prefs.pace) score += 2.5;

    // 2. Learned rule-based weights
    score += weights.movementScores[activity.movementType] * 1.2;
    score += weights.durationScores[activity.duration] * 1.3;
    score += weights.paceScores[activity.pace] * 1.5;
    score += weights.activityScores[activity.id] ?? 0;

    // 3. Strongly avoid activities user disliked or marked too difficult
    if (weights.dislikedActivityIds?.includes(activity.id)) {
      score -= 8.0;
    }

    // 4. If user recently found sessions too difficult, favor gentle difficulty 1
    if (weights.paceScores.gentle > weights.paceScores.usual + 0.3 && activity.difficulty === 1) {
      score += 2.2;
    }

    // 5. Avoid immediate repeat if user asked for another activity
    if (excludeActivityId && activity.id === excludeActivityId) {
      score -= 12.0;
    }

    return { activity, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const recommended = scored[0].activity;
  const alternatives = scored.slice(1, 5).map((s) => s.activity);

  const adaptedFromFeedback = weights.totalFeedbackCount > 0 && Boolean(weights.lastAdjustmentReason);
  const categoryLabel =
    prefs.movementType === 'light'
      ? 'light movement'
      : prefs.movementType === 'bodyweight'
      ? 'bodyweight movement'
      : 'seated movement';

  const reason = adaptedFromFeedback
    ? weights.lastAdjustmentReason!
    : `Matched to your ${prefs.duration}-minute ${categoryLabel} preference at a ${prefs.pace} pace.`;

  return {
    recommended,
    alternatives,
    reason,
    adaptedFromFeedback,
  };
}
