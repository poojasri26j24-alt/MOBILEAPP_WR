import { progressRepository, topicRepository } from '@/database';
import { QuizAttemptRecord, UserProgressState } from '@/types';
import { calculateAccuracy, calculateEarnedXp } from '@/utils/quiz-helpers';

export const quizService = {
  recordQuizCompletion(
    topicId: string,
    score: number,
    totalQuestions: number
  ): { attempt: QuizAttemptRecord; nextProgress: UserProgressState } {
    const topic = topicRepository.getTopicById(topicId);
    const baseXp = topic?.xpReward ?? 100;
    const accuracy = calculateAccuracy(score, totalQuestions);
    const xpEarned = calculateEarnedXp(score, totalQuestions, baseXp);

    const attempt: QuizAttemptRecord = {
      id: `attempt-${Date.now()}`,
      topicId,
      score,
      totalQuestions,
      accuracy,
      xpEarned,
      completedAt: new Date().toISOString(),
    };

    const currentProgress = progressRepository.getProgress();
    const projectedXp = currentProgress.totalXp + xpEarned;
    const completedTopicCount = Object.keys({
      ...currentProgress.topicProgress,
      [topicId]: true,
    }).length;

    const newlyUnlockedBadges: string[] = [];
    for (const badge of topicRepository.getAllBadges()) {
      if (badge.requiredXp && projectedXp >= badge.requiredXp) {
        newlyUnlockedBadges.push(badge.id);
      }
      if (
        badge.requiredCompletedTopics &&
        completedTopicCount >= badge.requiredCompletedTopics
      ) {
        newlyUnlockedBadges.push(badge.id);
      }
    }

    const nextProgress = progressRepository.saveAttempt(attempt, newlyUnlockedBadges);
    return { attempt, nextProgress };
  },
};
