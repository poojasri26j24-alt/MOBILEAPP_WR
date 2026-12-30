import * as Haptics from 'expo-haptics';
import { useCallback, useMemo, useState } from 'react';
import { Platform } from 'react-native';

import { culturalService } from '@/services';
import { progressStore } from '@/stores';
import { calculateAccuracy, calculateEarnedXp } from '@/utils/quiz-helpers';

export function useQuizSession(topicId: string | undefined) {
  const topic = useMemo(
    () => (topicId ? culturalService.getTopicById(topicId) : undefined) ?? culturalService.getFeaturedTopic(),
    [topicId]
  );

  const questions = useMemo(
    () => culturalService.getQuestionsForTopic(topic.id),
    [topic.id]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const progressRatio = questions.length > 0 ? (currentIndex + (completed ? 1 : 0)) / questions.length : 0;

  const triggerHaptic = useCallback((isCorrect: boolean) => {
    if (Platform.OS === 'web') return;
    Haptics.notificationAsync(
      isCorrect ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error
    );
  }, []);

  const selectOption = useCallback(
    (optionIndex: number) => {
      if (hasAnswered || !currentQuestion) return;
      setSelectedOption(optionIndex);
      const isCorrect = optionIndex === currentQuestion.correctIndex;
      if (isCorrect) {
        setScore((prev) => prev + 1);
      }
      triggerHaptic(isCorrect);
    },
    [hasAnswered, currentQuestion, triggerHaptic]
  );

  const advance = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
      progressStore.completeQuiz(topic.id, score, questions.length);
    }
  }, [currentIndex, questions.length, topic.id, score]);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  }, []);

  const accuracy = calculateAccuracy(score, questions.length);
  const earnedXp = calculateEarnedXp(score, questions.length, topic.xpReward);

  return {
    topic,
    questions,
    currentIndex,
    currentQuestion,
    selectedOption,
    hasAnswered,
    score,
    completed,
    progressRatio,
    accuracy,
    earnedXp,
    selectOption,
    advance,
    restart,
  };
}
