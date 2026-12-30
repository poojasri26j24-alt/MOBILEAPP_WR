import { UserProgressState } from '@/types';

export const DB_STORAGE_KEYS = {
  USER_PROGRESS: 'quizora_user_progress_v2',
} as const;

export const INITIAL_USER_PROGRESS: UserProgressState = {
  totalXp: 0,
  dailyXpEarned: 0,
  dailyGoalXp: 150,
  streakDays: 0,
  lastActiveDate: null,
  lastTopicId: null,
  regionsExplored: 0,
  topicProgress: {},
  unlockedBadgeIds: ['badge-1'],
  recentAttempts: [],
  bookmarkedTopicIds: [],
  recentTopicIds: [],
};
