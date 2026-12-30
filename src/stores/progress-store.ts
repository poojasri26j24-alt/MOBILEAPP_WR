import { useSyncExternalStore } from 'react';

import { progressRepository } from '@/database';
import { quizService } from '@/services';
import { UserProgressState } from '@/types';

type Listener = () => void;

const listeners = new Set<Listener>();
let snapshot: UserProgressState = progressRepository.getProgress();

function emitChange() {
  listeners.forEach((listener) => listener());
}

export const progressStore = {
  getSnapshot(): UserProgressState {
    return snapshot;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  completeQuiz(topicId: string, score: number, totalQuestions: number) {
    const { attempt, nextProgress } = quizService.recordQuizCompletion(
      topicId,
      score,
      totalQuestions
    );
    snapshot = nextProgress;
    emitChange();
    return attempt;
  },

  resetProgress() {
    snapshot = progressRepository.resetProgress();
    emitChange();
  },

  toggleBookmarkTopic(topicId: string) {
    snapshot = progressRepository.toggleBookmarkTopic(topicId);
    emitChange();
  },

  recordTopicOpened(topicId: string) {
    snapshot = progressRepository.recordTopicOpened(topicId);
    emitChange();
  },
};

export function useProgressStore(): UserProgressState {
  return useSyncExternalStore(progressStore.subscribe, progressStore.getSnapshot);
}
