import { topicRepository } from '@/database';
import {
  CulturalBadge,
  CulturalQuestion,
  CulturalSpotlight,
  CulturalTopic,
  Difficulty,
  LearningTopic,
} from '@/types';

export const culturalService = {
  getTopics(difficulty: 'All' | Difficulty = 'All'): readonly CulturalTopic[] {
    const allTopics = topicRepository.getAllTopics();
    if (difficulty === 'All') return allTopics;
    return allTopics.filter((topic) => topic.difficulty === difficulty);
  },

  getTopicById(topicId: string): CulturalTopic | undefined {
    return topicRepository.getTopicById(topicId);
  },

  getFeaturedTopic(): CulturalTopic {
    return topicRepository.getAllTopics()[0];
  },

  getQuestionsForTopic(topicId: string): readonly CulturalQuestion[] {
    return topicRepository.getQuestionsByTopicId(topicId);
  },

  getLearningTopicsByCategory(categoryId: string): readonly LearningTopic[] {
    return topicRepository.getLearningTopicsByCategory(categoryId);
  },

  getLearningTopicById(learningTopicId: string): LearningTopic | undefined {
    return topicRepository.getLearningTopicById(learningTopicId);
  },

  getRelatedLearningTopics(learningTopicId: string): readonly LearningTopic[] {
    const current = topicRepository.getLearningTopicById(learningTopicId);
    if (!current) return [];
    return current.relatedTopicIds
      .map((id) => topicRepository.getLearningTopicById(id))
      .filter((item): item is LearningTopic => Boolean(item));
  },

  searchCategories(query: string): readonly CulturalTopic[] {
    const q = query.trim().toLowerCase();
    const all = topicRepository.getAllTopics();
    if (!q) return all;
    return all.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        cat.region.toLowerCase().includes(q)
    );
  },

  searchAndFilterTopics(params: {
    query: string;
    categoryId: string;
    sortBy: 'default' | 'az' | 'za' | 'bookmarked';
    bookmarkedIds: readonly string[];
    onlyBookmarked: boolean;
  }): readonly LearningTopic[] {
    const q = params.query.trim().toLowerCase();
    let list = [...topicRepository.getAllLearningTopics()];

    if (params.categoryId !== 'all') {
      list = list.filter((item) => item.categoryId === params.categoryId);
    }

    if (params.onlyBookmarked) {
      list = list.filter((item) => params.bookmarkedIds.includes(item.id));
    }

    if (q) {
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.introduction.toLowerCase().includes(q) ||
          item.importantFacts.some((f) => f.toLowerCase().includes(q)) ||
          item.examples.some((e) => e.toLowerCase().includes(q))
      );
    }

    if (params.sortBy === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (params.sortBy === 'za') {
      list.sort((a, b) => b.title.localeCompare(a.title));
    } else if (params.sortBy === 'bookmarked') {
      list.sort((a, b) => {
        const aFav = params.bookmarkedIds.includes(a.id) ? 1 : 0;
        const bFav = params.bookmarkedIds.includes(b.id) ? 1 : 0;
        return bFav - aFav;
      });
    }

    return list;
  },

  getSpotlights(regionFilter = 'All'): readonly CulturalSpotlight[] {
    const all = topicRepository.getAllSpotlights();
    if (regionFilter === 'All') return all;
    if (regionFilter === 'Asia') {
      return all.filter(
        (item) =>
          item.region.includes('Japan') ||
          item.region.includes('Asia') ||
          item.region.includes('Thailand')
      );
    }
    if (regionFilter === 'Americas') {
      return all.filter((item) => item.region.includes('Peru'));
    }
    if (regionFilter === 'Craft & Trade') {
      return all.filter(
        (item) => item.eraOrType.includes('Craft') || item.eraOrType.includes('Trade')
      );
    }
    return all;
  },

  getBadges(): readonly CulturalBadge[] {
    return topicRepository.getAllBadges();
  },
};
