import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useDemoStore } from './demoStore';
import {
  ZustandNameDisplay,
  ZustandEmailDisplay,
  ZustandBioDisplay,
} from './DemoComponents';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { colors } from '../../shared/theme/colors';
import { spacing } from '../../shared/theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'ZustandDemo'>;

function ZustandActionPanel() {
  const updateName = useDemoStore((s) => s.updateName);
  const updateEmail = useDemoStore((s) => s.updateEmail);
  const updateBio = useDemoStore((s) => s.updateBio);
  const reset = useDemoStore((s) => s.reset);

  return (
    <View style={styles.actionPanel}>
      <Text style={styles.actionTitle}>Edit Profile Fields</Text>
      <Text style={styles.actionSubtitle}>
        Each button updates ONE field — watch only that preview re-render
      </Text>
      <View style={styles.buttonColumn}>
        <PrimaryButton title="Update Name" onPress={updateName} />
        <PrimaryButton title="Update Email" onPress={updateEmail} variant="outline" />
        <PrimaryButton title="Update Bio" onPress={updateBio} variant="outline" />
        <PrimaryButton title="Reset All" onPress={reset} variant="secondary" />
      </View>
    </View>
  );
}

export function ZustandDemoScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.backButton} onPress={() => navigation.goBack()}>
            {'<'} Back
          </Text>
          <Text style={styles.title}>Zustand</Text>
          <Text style={styles.subtitle}>Profile form with Zustand selectors</Text>
        </View>

        <View style={styles.successCard}>
          <Text style={styles.successText}>
            Same three fields in one store. Each preview uses a{' '}
            <Text style={styles.bold}>selector</Text> —{' '}
            {`useDemoStore(s => s.name)`} — so it only re-renders when its
            specific slice changes.
          </Text>
        </View>

        <ZustandActionPanel />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: colors.success }]} />
            <Text style={styles.sectionTitle}>Preview Components</Text>
            <View style={styles.sectionTag}>
              <Text style={styles.sectionTagText}>Selective re-render</Text>
            </View>
          </View>
          <ZustandNameDisplay />
          <ZustandEmailDisplay />
          <ZustandBioDisplay />
        </View>

        <View style={styles.explanationCard}>
          <Text style={styles.explanationTitle}>What happens</Text>
          <Text style={styles.explanationText}>
            Tap "Update Name" — only the Name badge increments and flashes
            green. Email and Bio stay untouched.
          </Text>
          <Text style={styles.explanationText}>
            Zustand's external store uses subscription-based selectors. Each
            component subscribes to a specific slice and Zustand runs a shallow
            equality check — if the selected value didn't change, the component
            skips re-rendering entirely.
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
  backButton: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: spacing.md,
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
  successCard: {
    backgroundColor: colors.successLight,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  successText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  bold: {
    fontWeight: '700',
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
  sectionTag: {
    backgroundColor: colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sectionTagText: {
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
