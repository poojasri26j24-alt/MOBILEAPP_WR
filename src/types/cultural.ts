export type Difficulty = 'Explorer' | 'Scholar' | 'Master';

export type CulturalRegion =
  | 'Global'
  | 'East Asia'
  | 'Southeast Asia'
  | 'South Asia'
  | 'Middle East'
  | 'West Africa'
  | 'Northeast Africa'
  | 'East Africa'
  | 'Latin America'
  | 'Andes'
  | 'Eurasia'
  | 'Mediterranean & Americas';

export interface CulturalQuestion {
  id: string;
  topicId: string;
  question: string;
  options: readonly string[];
  correctIndex: number;
  culturalInsight: string;
  region: string;
  difficulty?: Difficulty;
}

export interface LearningTopic {
  id: string;
  categoryId: string;
  title: string;
  introduction: string;
  importantFacts: readonly string[];
  examples: readonly string[];
  interestingInfo: string;
  detailedExplanation: string;
  relatedTopicIds: readonly string[];
}

export interface CulturalTopic {
  id: string;
  title: string;
  subtitle: string;
  region: string;
  icon: string;
  gradient: readonly [string, string];
  difficulty: Difficulty;
  estimatedMinutes: number;
  xpReward: number;
  factHighlight: string;
  questionCount: number;
}

export interface CulturalSpotlight {
  id: string;
  title: string;
  region: string;
  eraOrType: string;
  summary: string;
  topicId: string;
  accentColor: string;
}

export interface CulturalBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  requiredXp?: number;
  requiredCompletedTopics?: number;
}

export interface TopicProgressRecord {
  topicId: string;
  bestScore: number;
  totalQuestions: number;
  attempts: number;
  completedAt: string;
}

export interface QuizAttemptRecord {
  id: string;
  topicId: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  xpEarned: number;
  completedAt: string;
}

export interface UserProgressState {
  totalXp: number;
  dailyXpEarned: number;
  dailyGoalXp: number;
  streakDays: number;
  lastActiveDate: string | null;
  lastTopicId: string | null;
  regionsExplored: number;
  topicProgress: Record<string, TopicProgressRecord>;
  unlockedBadgeIds: string[];
  recentAttempts: QuizAttemptRecord[];
  bookmarkedTopicIds: string[];
  recentTopicIds: string[];
}
