import { Difficulty } from '@/types';

export const DIFFICULTY_OPTIONS: readonly ('All' | Difficulty)[] = [
  'All',
  'Explorer',
  'Scholar',
  'Master',
];

export const EXPLORE_REGION_FILTERS: readonly string[] = [
  'All',
  'Asia',
  'Americas',
  'Craft & Trade',
];

export const XP_PER_LEVEL = 150;

export const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = {
  Explorer: 1,
  Scholar: 1.25,
  Master: 1.5,
};
