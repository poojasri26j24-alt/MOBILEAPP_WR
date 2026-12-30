import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration, ScreenHeader, TopicCard } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { TopicSortOption, useExploreSearch } from '@/hooks/use-explore-search';
import { useThemePalette } from '@/hooks/use-theme-palette';

const SORT_OPTIONS: { label: string; value: TopicSortOption }[] = [
  { label: 'Default', value: 'default' },
  { label: 'A–Z', value: 'az' },
  { label: 'Z–A', value: 'za' },
  { label: 'Saved First', value: 'bookmarked' },
];

export function ExploreScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const {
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
    bookmarkedTopicIds,
    toggleBookmark,
    clearFilters,
  } = useExploreSearch();

  const hasActiveSearchOrFilter =
    query.trim().length > 0 || selectedCategoryId !== 'all' || onlyBookmarked;
  const isEmpty = filteredCategories.length === 0 && filteredTopics.length === 0;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <ScreenHeader
          eyebrow="SEARCH & EXPLORE"
          title="Cultural Atlas"
          subtitle="Search topics, filter categories, bookmark favorites, and revisit recent lessons."
        />

        {/* Search Bar */}
        <View
          style={[
            styles.searchBox,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}>
          <Ionicons name="search" size={18} color={palette.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cultural topics or categories..."
            placeholderTextColor={palette.textMuted}
            style={[styles.searchInput, { color: palette.text }]}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={palette.textMuted} />
            </Pressable>
          )}
        </View>

        {/* Filter by Category */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}>
          <Pressable
            onPress={() => setSelectedCategoryId('all')}
            style={[
              styles.chip,
              {
                backgroundColor: selectedCategoryId === 'all' ? palette.primary : palette.surface,
                borderColor: selectedCategoryId === 'all' ? palette.primary : palette.border,
              },
            ]}>
            <Text
              style={[
                styles.chipText,
                { color: selectedCategoryId === 'all' ? '#FFFFFF' : palette.textSecondary },
              ]}>
              All Categories
            </Text>
          </Pressable>
          {allCategories.map((cat) => {
            const active = selectedCategoryId === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setSelectedCategoryId(cat.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? palette.primary : palette.surface,
                    borderColor: active ? palette.primary : palette.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? '#FFFFFF' : palette.textSecondary },
                  ]}>
                  {cat.title}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Sort & Bookmarks Row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}>
          <Pressable
            onPress={() => setOnlyBookmarked((prev) => !prev)}
            style={[
              styles.sortChip,
              {
                backgroundColor: onlyBookmarked ? palette.accentSoft : palette.surface,
                borderColor: onlyBookmarked ? palette.accent : palette.border,
              },
            ]}>
            <Ionicons
              name={onlyBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={14}
              color={onlyBookmarked ? palette.accent : palette.textSecondary}
            />
            <Text
              style={[
                styles.sortText,
                { color: onlyBookmarked ? palette.accent : palette.textSecondary },
              ]}>
              Bookmarked ({bookmarkedTopicIds.length})
            </Text>
          </Pressable>

          {SORT_OPTIONS.map((opt) => {
            const active = sortBy === opt.value;
            return (
              <Pressable
                key={opt.value}
                onPress={() => setSortBy(opt.value)}
                style={[
                  styles.sortChip,
                  {
                    backgroundColor: active ? palette.primaryLight : palette.surface,
                    borderColor: active ? palette.primary : palette.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.sortText,
                    { color: active ? palette.primary : palette.textSecondary },
                  ]}>
                  Sort: {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Empty State */}
        {isEmpty ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}>
            <View style={[styles.emptyIconBox, { backgroundColor: palette.surfaceMuted }]}>
              <Ionicons name="search-outline" size={32} color={palette.textMuted} />
            </View>
            <Text style={[Typography.h2, { color: palette.text, textAlign: 'center' }]}>
              No Results Found
            </Text>
            <Text style={[Typography.body, { color: palette.textSecondary, textAlign: 'center' }]}>
              Try a different keyword or clear your active category and bookmark filters.
            </Text>
            <Pressable
              onPress={clearFilters}
              style={[styles.resetBtn, { backgroundColor: palette.primary }]}>
              <Text style={[Typography.button, { color: '#FFFFFF' }]}>Clear Search & Filters</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* Recently Opened Topics */}
            {!hasActiveSearchOrFilter && recentTopics.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={[Typography.h2, { color: palette.text }]}>Recently Opened</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.recentRow}>
                  {recentTopics.map((topic) => (
                    <Pressable
                      key={topic.id}
                      onPress={() => router.push(`/topic/${topic.id}` as Href)}
                      style={[
                        styles.recentCard,
                        { backgroundColor: palette.surface, borderColor: palette.border },
                      ]}>
                      <CulturalIllustration variant={topic.categoryId} size={40} />
                      <Text
                        style={[Typography.h3, { color: palette.text, fontSize: 14 }]}
                        numberOfLines={2}>
                        {topic.title}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            )}

            {/* Popular / Matching Categories */}
            {filteredCategories.length > 0 && !onlyBookmarked && (
              <View style={styles.sectionBlock}>
                <Text style={[Typography.h2, { color: palette.text }]}>
                  {hasActiveSearchOrFilter ? 'Matching Categories' : 'Popular Categories'}
                </Text>
                <View style={styles.grid}>
                  {(hasActiveSearchOrFilter ? filteredCategories : popularCategories).map(
                    (category) => (
                      <TopicCard
                        key={category.id}
                        topic={category}
                        variant="grid"
                        onPress={(id) => router.push(`/learn/${id}` as Href)}
                      />
                    )
                  )}
                </View>
              </View>
            )}

            {/* Cultural Topics List */}
            {filteredTopics.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={[Typography.h2, { color: palette.text }]}>
                  Cultural Topics ({filteredTopics.length})
                </Text>
                <View style={styles.list}>
                  {filteredTopics.map((topic) => {
                    const isSaved = bookmarkedTopicIds.includes(topic.id);
                    const categoryTitle =
                      allCategories.find((c) => c.id === topic.categoryId)?.title ?? '';
                    return (
                      <Pressable
                        key={topic.id}
                        onPress={() => router.push(`/topic/${topic.id}` as Href)}
                        style={({ pressed }) => [
                          styles.topicCard,
                          { backgroundColor: palette.surface, borderColor: palette.border },
                          pressed && { opacity: 0.88 },
                        ]}>
                        <CulturalIllustration variant={topic.categoryId} size={48} />
                        <View style={styles.topicInfo}>
                          <Text style={[Typography.eyebrow, { color: palette.accent }]}>
                            {categoryTitle}
                          </Text>
                          <Text style={[Typography.h3, { color: palette.text }]}>
                            {topic.title}
                          </Text>
                          <Text
                            style={[Typography.body, { color: palette.textSecondary, fontSize: 13 }]}
                            numberOfLines={2}>
                            {topic.introduction}
                          </Text>
                        </View>
                        <Pressable
                          onPress={() => toggleBookmark(topic.id)}
                          hitSlop={8}
                          style={styles.bookmarkBtn}>
                          <Ionicons
                            name={isSaved ? 'bookmark' : 'bookmark-outline'}
                            size={20}
                            color={isSaved ? palette.accent : palette.textMuted}
                          />
                        </Pressable>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: Spacing.xl, paddingBottom: 32, gap: Spacing.md },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  chipRow: { gap: Spacing.sm, paddingVertical: 2 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  chipText: { fontSize: 13, fontWeight: '700' },
  sortChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  sortText: { fontSize: 12, fontWeight: '700' },
  sectionBlock: { gap: Spacing.md, marginTop: Spacing.xs },
  recentRow: { gap: Spacing.md },
  recentCard: {
    width: 150,
    padding: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  list: { gap: Spacing.md },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  topicInfo: { flex: 1, gap: 3 },
  bookmarkBtn: { padding: 4 },
  emptyCard: {
    marginTop: Spacing.md,
    padding: Spacing.xxl,
    borderRadius: Radii.xl,
    borderWidth: 1,
    alignItems: 'center',
    gap: Spacing.md,
  },
  emptyIconBox: {
    width: 64,
    height: 64,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtn: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: 12,
    borderRadius: Radii.md,
    marginTop: Spacing.xs,
  },
});
