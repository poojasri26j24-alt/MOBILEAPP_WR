import { useMemo, useState } from 'react';

import { culturalService } from '@/services';
import { progressStore, useProgressStore } from '@/stores';
import { LearningTopic } from '@/types';

export type TopicSortOption = 'default' | 'az' | 'za' | 'bookmarked';

export function useExploreSearch() {
  const progress = useProgressStore();
  const [query, setQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [sortBy, setSortBy] = useState<TopicSortOption>('default');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const allCategories = useMemo(() => culturalService.getTopics('All'), []);

  const filteredCategories = useMemo(() => {
    const byQuery = culturalService.searchCategories(query);
    if (selectedCategoryId === 'all') return byQuery;
    return byQuery.filter((cat) => cat.id === selectedCategoryId);
  }, [query, selectedCategoryId]);

  const filteredTopics = useMemo(
    () =>
      culturalService.searchAndFilterTopics({
        query,
        categoryId: selectedCategoryId,
        sortBy,
        bookmarkedIds: progress.bookmarkedTopicIds,
        onlyBookmarked,
      }),
    [query, selectedCategoryId, sortBy, progress.bookmarkedTopicIds, onlyBookmarked]
  );

  const recentTopics = useMemo(
    () =>
      progress.recentTopicIds
        .map((id) => culturalService.getLearningTopicById(id))
        .filter((item): item is LearningTopic => Boolean(item)),
    [progress.recentTopicIds]
  );

  const popularCategories = useMemo(() => allCategories.slice(0, 4), [allCategories]);

  const clearFilters = () => {
    setQuery('');
    setSelectedCategoryId('all');
    setSortBy('default');
    setOnlyBookmarked(false);
  };

  return {
    query,
    setQuery,
    selectedCategoryId,
    setSelectedCategoryId,
    sortBy,
    setSortBy,
    onlyBookmarked,
    setOnlyBookmarked,
    allCategories,
    filteredCategories,
    filteredTopics,
    recentTopics,
    popularCategories,
    bookmarkedTopicIds: progress.bookmarkedTopicIds,
    toggleBookmark: progressStore.toggleBookmarkTopic,
    clearFilters,
  };
}
