import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration, QuizoraLogo } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';

interface OnboardingSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  illustration: 'onboarding-atlas' | 'onboarding-quiz' | 'onboarding-mastery';
}

const ONBOARDING_SLIDES: readonly OnboardingSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'DISCOVER',
    title: 'Explore Global Cultures',
    description:
      'Journey across regions to uncover festivals, ancient monuments, culinary heritage, and traditional arts.',
    illustration: 'onboarding-atlas',
  },
  {
    id: 'slide-2',
    eyebrow: 'LEARN & PLAY',
    title: 'Interactive Cultural Quizzes',
    description:
      'Answer curated questions with instant feedback and rich cultural insights after every round.',
    illustration: 'onboarding-quiz',
  },
  {
    id: 'slide-3',
    eyebrow: 'ACHIEVE',
    title: 'Track Mastery & Streaks',
    description:
      'Earn Cultural XP, build daily learning streaks, and unlock regional badges as you progress.',
    illustration: 'onboarding-mastery',
  },
];

export function OnboardingScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isLastSlide = activeIndex === ONBOARDING_SLIDES.length - 1;

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / Math.max(width, 1));
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (isLastSlide) {
      router.replace('/(tabs)');
      return;
    }
    const nextIndex = activeIndex + 1;
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setActiveIndex(nextIndex);
  };

  const handleBack = () => {
    if (activeIndex > 0) {
      const prevIndex = activeIndex - 1;
      listRef.current?.scrollToIndex({ index: prevIndex, animated: true });
      setActiveIndex(prevIndex);
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/welcome' as Href);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable onPress={handleBack} style={styles.backRow}>
          <Ionicons name="arrow-back" size={20} color={palette.text} />
          <QuizoraLogo size={28} />
          <Text style={[styles.brandText, { color: palette.text }]}>QUIZORA</Text>
        </Pressable>
        <Pressable onPress={() => router.replace('/(tabs)')}>
          <Text style={[Typography.caption, { color: palette.textSecondary, fontSize: 13 }]}>
            Skip
          </Text>
        </Pressable>
      </View>

      {/* Slides */}
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View
              style={[
                styles.illustrationBox,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}>
              <CulturalIllustration variant={item.illustration} size={172} />
            </View>
            <View style={styles.textBlock}>
              <Text style={[Typography.eyebrow, { color: palette.accent }]}>{item.eyebrow}</Text>
              <Text style={[Typography.h1, styles.slideTitle, { color: palette.text }]}>
                {item.title}
              </Text>
              <Text style={[Typography.body, styles.slideDesc, { color: palette.textSecondary }]}>
                {item.description}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Footer Controls */}
      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {ONBOARDING_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <View
                key={slide.id}
                style={[
                  styles.dot,
                  {
                    width: active ? 24 : 8,
                    backgroundColor: active ? palette.primary : palette.border,
                  },
                ]}
              />
            );
          })}
        </View>

        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: palette.primary },
            pressed && { opacity: 0.88 },
          ]}>
          <Text style={[Typography.button, styles.primaryBtnText]}>
            {isLastSlide ? 'Get Started' : 'Next'}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  brandText: {
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
  slide: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    justifyContent: 'center',
    gap: Spacing.xxl,
  },
  illustrationBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    borderRadius: Radii.xl,
    borderWidth: 1,
  },
  textBlock: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  slideTitle: {
    textAlign: 'center',
  },
  slideDesc: {
    textAlign: 'center',
    paddingHorizontal: Spacing.sm,
  },
  footer: {
    padding: Spacing.xxl,
    gap: Spacing.xl,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dot: {
    height: 8,
    borderRadius: Radii.pill,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 16,
    borderRadius: Radii.md,
  },
  primaryBtnText: {
    color: '#FFFFFF',
  },
});
