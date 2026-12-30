import { Href, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { QuizoraLogo } from '@/components/quizora';
import { Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function SplashScreenView() {
  const router = useRouter();
  const { palette } = useThemePalette();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      router.replace('/welcome' as Href);
    }, 1600);

    return () => clearTimeout(timer);
  }, [opacity, router]);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]}>
      <Pressable style={styles.container} onPress={() => router.replace('/welcome' as Href)}>
        <Animated.View style={[styles.centerBlock, { opacity }]}>
          <QuizoraLogo size={92} />
          <View style={styles.brandBlock}>
            <Text style={[styles.brandName, { color: palette.text }]}>QUIZORA</Text>
            <Text style={[Typography.body, styles.tagline, { color: palette.accent }]}>
              Explore Culture. Learn. Play.
            </Text>
          </View>
        </Animated.View>

        <Text style={[Typography.caption, styles.footerText, { color: palette.textMuted }]}>
          Cultural Learning & Interactive Quizzes
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: Spacing.xxl,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  centerBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.xl,
  },
  brandBlock: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  brandName: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 3.5,
  },
  tagline: {
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  footerText: {
    marginBottom: Spacing.md,
  },
});
