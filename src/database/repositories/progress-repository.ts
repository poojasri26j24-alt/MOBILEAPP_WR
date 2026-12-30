import { dbClient } from '../client';
import { DB_STORAGE_KEYS, INITIAL_USER_PROGRESS } from '../schema';
import { QuizAttemptRecord, UserProgressState } from '@/types';

export const progressRepository = {
  getProgress(): UserProgressState {
    return (
      dbClient.get<UserProgressState>(DB_STORAGE_KEYS.USER_PROGRESS) ?? INITIAL_USER_PROGRESS
    );
  },

  saveAttempt(attempt: QuizAttemptRecord, newlyUnlockedBadgeIds: string[]): UserProgressState {
    const current = this.getProgress();
    const prevTopic = current.topicProgress[attempt.topicId];

    const updatedTopic = {
      topicId: attempt.topicId,
      bestScore: prevTopic ? Math.max(prevTopic.bestScore, attempt.score) : attempt.score,
      totalQuestions: attempt.totalQuestions,
      attempts: prevTopic ? prevTopic.attempts + 1 : 1,
      completedAt: attempt.completedAt,
    };

    const mergedBadges = Array.from(
      new Set([...current.unlockedBadgeIds, ...newlyUnlockedBadgeIds])
    );

    const nextState: UserProgressState = {
      ...current,
      totalXp: current.totalXp + attempt.xpEarned,
      topicProgress: {
        ...current.topicProgress,
        [attempt.topicId]: updatedTopic,
      },
      unlockedBadgeIds: mergedBadges,
      recentAttempts: [attempt, ...current.recentAttempts].slice(0, 20),
    };

    dbClient.set(DB_STORAGE_KEYS.USER_PROGRESS, nextState);
    return nextState;
  },

  resetProgress(): UserProgressState {
    dbClient.reset();
    return this.getProgress();
  },
};
