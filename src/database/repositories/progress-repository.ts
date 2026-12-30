import { dbClient } from '../client';
import { DB_STORAGE_KEYS, INITIAL_USER_PROGRESS } from '../schema';
import { QuizAttemptRecord, UserProgressState } from '@/types';

export const progressRepository = {
  getProgress(): UserProgressState {
    return (
      dbClient.get<UserProgressState>(DB_STORAGE_KEYS.USER_PROGRESS) ?? INITIAL_USER_PROGRESS
    );
  },

  saveAttempt(
    attempt: QuizAttemptRecord,
    newlyUnlockedBadgeIds: string[],
    regionsExploredCount: number
  ): UserProgressState {
    const current = this.getProgress();
    const prevTopic = current.topicProgress[attempt.topicId];
    const today = attempt.completedAt.slice(0, 10);
    const isSameDay = current.lastActiveDate === today;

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
      dailyXpEarned: (isSameDay ? current.dailyXpEarned : 0) + attempt.xpEarned,
      streakDays: isSameDay ? Math.max(current.streakDays, 1) : current.streakDays + 1,
      lastActiveDate: today,
      lastTopicId: attempt.topicId,
      regionsExplored: Math.max(current.regionsExplored, regionsExploredCount),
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

  toggleBookmarkTopic(topicId: string): UserProgressState {
    const current = this.getProgress();
    const exists = current.bookmarkedTopicIds.includes(topicId);
    const bookmarkedTopicIds = exists
      ? current.bookmarkedTopicIds.filter((id) => id !== topicId)
      : [topicId, ...current.bookmarkedTopicIds];
    const nextState: UserProgressState = {
      ...current,
      bookmarkedTopicIds,
    };
    dbClient.set(DB_STORAGE_KEYS.USER_PROGRESS, nextState);
    return nextState;
  },

  recordTopicOpened(topicId: string): UserProgressState {
    const current = this.getProgress();
    const recentTopicIds = [
      topicId,
      ...current.recentTopicIds.filter((id) => id !== topicId),
    ].slice(0, 8);
    const nextState: UserProgressState = {
      ...current,
      recentTopicIds,
    };
    dbClient.set(DB_STORAGE_KEYS.USER_PROGRESS, nextState);
    return nextState;
  },
};
