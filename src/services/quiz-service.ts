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
    const completedTopicIds = Object.keys({
      ...currentProgress.topicProgress,
      [topicId]: true,
    });

    const uniqueRegions = new Set<string>();
    for (const id of completedTopicIds) {
      for (const question of topicRepository.getQuestionsByTopicId(id)) {
        uniqueRegions.add(question.region);
      }
    }

    const newlyUnlockedBadges: string[] = [];
    if (
      (topicId === 'festivals-celebrations' || topicId === 'world-festivals') &&
      accuracy === 100
    ) {
      newlyUnlockedBadges.push('badge-2');
    }
    for (const badge of topicRepository.getAllBadges()) {
      if (badge.requiredXp && projectedXp >= badge.requiredXp) {
        newlyUnlockedBadges.push(badge.id);
      }
      if (
        badge.requiredCompletedTopics &&
        completedTopicIds.length >= badge.requiredCompletedTopics
      ) {
        newlyUnlockedBadges.push(badge.id);
      }
    }

    const nextProgress = progressRepository.saveAttempt(
      attempt,
      newlyUnlockedBadges,
      uniqueRegions.size
    );
    return { attempt, nextProgress };
  },
};
