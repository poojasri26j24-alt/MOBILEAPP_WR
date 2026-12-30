import { Difficulty } from '@/types';
import { XP_PER_LEVEL } from '@/constants/quiz-config';

export function calculateAccuracy(score: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * 100);
}

export function calculateEarnedXp(score: number, total: number, baseXpReward: number): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * baseXpReward);
}

export function calculateLevel(totalXp: number): number {
  return Math.max(1, Math.floor(totalXp / XP_PER_LEVEL) + 1);
}

export function getRankTitle(level: number): string {
  if (level >= 10) return 'MASTER CURATOR';
  if (level >= 6) return 'CULTURAL SCHOLAR';
  return 'CULTURAL EXPLORER';
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function formatMinutes(minutes: number): string {
  return `~${minutes} min`;
}

export function shuffleItems<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDifficultyOrder(difficulty: Difficulty): number {
  switch (difficulty) {
    case 'Explorer':
      return 1;
    case 'Scholar':
      return 2;
    case 'Master':
      return 3;
  }
}
