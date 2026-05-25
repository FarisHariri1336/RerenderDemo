import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { FormProvider, useFormContext } from './DemoContext';
import { useDemoStore } from './demoStore';
import {
  ContextNameDisplay,
  ContextEmailDisplay,
  ContextBioDisplay,
  ZustandNameDisplay,
  ZustandEmailDisplay,
  ZustandBioDisplay,
} from './DemoComponents';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { colors } from '../../shared/theme/colors';
import { spacing } from '../../shared/theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'RerenderDemo'>;

/**
 * Dispatches to BOTH Context and Zustand so the user can compare side by side.
 * Must be inside FormProvider.
 */
function ActionPanel() {
  const ctx = useFormContext();
  const zustandUpdateName = useDemoStore((s) => s.updateName);
  const zustandUpdateEmail = useDemoStore((s) => s.updateEmail);
  const zustandUpdateBio = useDemoStore((s) => s.updateBio);
  const zustandReset = useDemoStore((s) => s.reset);

  return (
    <View style={styles.actionPanel}>
      <Text style={styles.actionTitle}>Edit Profile Fields</Text>
      <Text style={styles.actionSubtitle}>
        Each button updates ONE field in BOTH systems simultaneously
      </Text>
      <View style={styles.buttonColumn}>
        <PrimaryButton
          title="Update Name"
          onPress={() => { ctx.updateName(); zustandUpdateName(); }}
        />
        <PrimaryButton
          title="Update Email"
          onPress={() => { ctx.updateEmail(); zustandUpdateEmail(); }}
          variant="outline"
        />
        <PrimaryButton
          title="Update Bio"
          onPress={() => { ctx.updateBio(); zustandUpdateBio(); }}
          variant="outline"
        />
        <PrimaryButton
          title="Reset All"
          onPress={() => { ctx.reset(); zustandReset(); }}
          variant="secondary"
        />
      </View>
    </View>
  );
}

export function RerenderDemoScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Re-render Demo</Text>
          <Text style={styles.subtitle}>Context API vs Zustand</Text>
        </View>

        {/* Intro */}
        <View style={styles.introCard}>
          <Text style={styles.introText}>
            Imagine a <Text style={styles.bold}>profile edit form</Text> with
            three fields: <Text style={styles.bold}>name</Text>,{' '}
            <Text style={styles.bold}>email</Text>, and{' '}
            <Text style={styles.bold}>bio</Text>. All belong to one entity —
            you can't reasonably split them into separate contexts.
          </Text>
          <Text style={styles.introText}>
            Three preview cards each display one field. Watch the{' '}
            <Text style={styles.bold}>render count badges</Text> and{' '}
            <Text style={styles.bold}>flash effects</Text> when you update
            only ONE field.
          </Text>
        </View>

        {/* Try individually */}
        <View style={styles.navRow}>
          <Text style={styles.navLabel}>Try individually:</Text>
          <Text
            style={styles.navLink}
            onPress={() => navigation.navigate('ContextDemo')}
          >
            Context Only
          </Text>
          <Text style={styles.navSep}>|</Text>
          <Text
            style={styles.navLink}
            onPress={() => navigation.navigate('ZustandDemo')}
          >
            Zustand Only
          </Text>
        </View>

        {/* FormProvider wraps action panel + context consumers */}
        <FormProvider>
          <ActionPanel />

          {/* Context Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: colors.error }]} />
              <Text style={styles.sectionTitle}>React Context</Text>
              <View style={styles.sectionTagBad}>
                <Text style={styles.sectionTagBadText}>ALL re-render</Text>
              </View>
            </View>
            <ContextNameDisplay />
            <ContextEmailDisplay />
            <ContextBioDisplay />
          </View>
        </FormProvider>

        {/* Zustand Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: colors.success }]} />
            <Text style={styles.sectionTitle}>Zustand</Text>
            <View style={styles.sectionTagGood}>
              <Text style={styles.sectionTagGoodText}>Selective re-render</Text>
            </View>
          </View>
          <ZustandNameDisplay />
          <ZustandEmailDisplay />
          <ZustandBioDisplay />
        </View>

        {/* Explanation */}
        <View style={styles.explanationCard}>
          <Text style={styles.explanationTitle}>What to notice</Text>
          <Text style={styles.explanationText}>
            Tap "Update Name" — in the Context section, ALL THREE preview cards
            flash red and increment their badge. In Zustand, only the Name
            preview re-renders.
          </Text>
          <Text style={styles.explanationText}>
            Same for Email and Bio — Context always re-renders every consumer.
            Zustand only re-renders the one that reads the changed field.
          </Text>

          <Text style={[styles.explanationTitle, { marginTop: spacing.md }]}>
            Why not split into 3 contexts?
          </Text>
          <Text style={styles.explanationText}>
            These fields belong to one user profile. Creating a NameContext,
            EmailContext, and BioContext would be over-engineered and impractical
            — especially when real forms have 10+ fields. You'd need a context
            per field and a provider per context.
          </Text>

          <Text style={[styles.explanationTitle, { marginTop: spacing.md }]}>
            How Zustand solves it
          </Text>
          <Text style={styles.explanationText}>
            Zustand uses an external store with subscription-based selectors.{' '}
            {`useDemoStore(s => s.name)`} subscribes only to the `name` slice.
            When `email` changes, Zustand runs a shallow equality check on the
            selected value, sees it hasn't changed, and skips the re-render.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  introCard: {
    backgroundColor: colors.infoLight,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  introText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  bold: {
    fontWeight: '700',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  navLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  navLink: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  navSep: {
    fontSize: 14,
    color: colors.textLight,
  },
  actionPanel: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  buttonColumn: {
    gap: 0,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  sectionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  sectionTagBad: {
    backgroundColor: colors.errorLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sectionTagBadText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.error,
    textTransform: 'uppercase',
  },
  sectionTagGood: {
    backgroundColor: colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sectionTagGoodText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.success,
    textTransform: 'uppercase',
  },
  explanationCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: spacing.sm,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  explanationText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
