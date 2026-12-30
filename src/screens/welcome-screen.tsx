import { Ionicons } from '@expo/vector-icons';
import { Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CulturalIllustration, QuizoraLogo } from '@/components/quizora';
import { Radii, Spacing, Typography } from '@/constants/quizora-theme';
import { useThemePalette } from '@/hooks/use-theme-palette';

export function WelcomeScreen() {
  const router = useRouter();
  const { palette } = useThemePalette();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Brand Row */}
        <View style={styles.brandRow}>
          <QuizoraLogo size={46} />
          <View>
            <Text style={[styles.appName, { color: palette.text }]}>QUIZORA</Text>
            <Text style={[Typography.caption, { color: palette.accent }]}>
              Explore Culture. Learn. Play.
            </Text>
          </View>
        </View>

        {/* Hero Illustration Card */}
        <View
          style={[
            styles.illustrationCard,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}>
          <CulturalIllustration variant="onboarding-atlas" size={168} />
        </View>

        {/* Introduction */}
        <View style={styles.introBlock}>
          <Text style={[Typography.eyebrow, { color: palette.primary }]}>
            WELCOME TO QUIZORA
          </Text>
          <Text style={[Typography.h1, { color: palette.text }]}>
            Your Gateway to World Heritage
          </Text>
          <Text style={[Typography.body, { color: palette.textSecondary }]}>
            Discover living festivals, ancient civilizations, culinary traditions, and classical arts through concise, interactive cultural quizzes.
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actionsBlock}>
          <Pressable
            onPress={() => router.push('/onboarding' as Href)}
            style={({ pressed }) => [
              styles.primaryBtn,
              { backgroundColor: palette.primary },
              pressed && styles.pressed,
            ]}>
            <Text style={[Typography.button, styles.primaryBtnText]}>Get Started</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() => router.replace('/(tabs)')}
            style={({ pressed }) => [
              styles.secondaryBtn,
              { backgroundColor: palette.surface, borderColor: palette.border },
              pressed && styles.pressed,
            ]}>
            <Text style={[Typography.button, { color: palette.text }]}>
              Go to Home Dashboard
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.xxl,
    justifyContent: 'space-between',
    gap: Spacing.xl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  appName: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1.8,
  },
  illustrationCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    borderRadius: Radii.xl,
    borderWidth: 1,
  },
  introBlock: {
    gap: Spacing.sm,
  },
  actionsBlock: {
    gap: Spacing.md,
    marginTop: Spacing.sm,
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
  secondaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: Radii.md,
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.88,
  },
});
