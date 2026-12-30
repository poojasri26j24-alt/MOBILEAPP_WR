import { UserProgressState } from '@/types';

export const DB_STORAGE_KEYS = {
  USER_PROGRESS: 'quizora_user_progress_v1',
} as const;

export const INITIAL_USER_PROGRESS: UserProgressState = {
  totalXp: 420,
  streakDays: 5,
  regionsExplored: 14,
  topicProgress: {
    'world-festivals': {
      topicId: 'world-festivals',
      bestScore: 3,
      totalQuestions: 4,
      attempts: 1,
      completedAt: '2026-12-29T10:00:00.000Z',
    },
    'culinary-heritage': {
      topicId: 'culinary-heritage',
      bestScore: 2,
      totalQuestions: 3,
      attempts: 1,
      completedAt: '2026-12-28T15:30:00.000Z',
    },
  },
  unlockedBadgeIds: ['badge-1', 'badge-2'],
  recentAttempts: [],
};
