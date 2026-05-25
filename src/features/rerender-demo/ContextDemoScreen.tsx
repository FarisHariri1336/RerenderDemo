import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { FormProvider, useFormContext } from './DemoContext';
import {
  ContextNameDisplay,
  ContextEmailDisplay,
  ContextBioDisplay,
} from './DemoComponents';
import { PrimaryButton } from '../../shared/components/PrimaryButton';
import { colors } from '../../shared/theme/colors';
import { spacing } from '../../shared/theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'ContextDemo'>;

function ContextActionPanel() {
  const ctx = useFormContext();

  return (
    <View style={styles.actionPanel}>
      <Text style={styles.actionTitle}>Edit Profile Fields</Text>
      <Text style={styles.actionSubtitle}>
        Each button updates ONE field — watch ALL three previews re-render
      </Text>
      <View style={styles.buttonColumn}>
        <PrimaryButton title="Update Name" onPress={ctx.updateName} />
        <PrimaryButton title="Update Email" onPress={ctx.updateEmail} variant="outline" />
        <PrimaryButton title="Update Bio" onPress={ctx.updateBio} variant="outline" />
        <PrimaryButton title="Reset All" onPress={ctx.reset} variant="secondary" />
      </View>
    </View>
  );
}

export function ContextDemoScreen({ navigation }: Props) {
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
          <Text style={styles.title}>Context API</Text>
          <Text style={styles.subtitle}>Profile form with React Context</Text>
        </View>

        <View style={styles.warningCard}>
          <Text style={styles.warningText}>
            All three fields live in one Context provider. Each preview
            component destructures only the field it needs, but{' '}
            <Text style={styles.bold}>useContext has no selector</Text> — so
            changing any field re-renders every consumer.
          </Text>
        </View>

        <FormProvider>
          <ContextActionPanel />

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: colors.error }]} />
              <Text style={styles.sectionTitle}>Preview Components</Text>
              <View style={styles.sectionTag}>
                <Text style={styles.sectionTagText}>ALL re-render</Text>
              </View>
            </View>
            <ContextNameDisplay />
            <ContextEmailDisplay />
            <ContextBioDisplay />
          </View>
        </FormProvider>

        <View style={styles.explanationCard}>
          <Text style={styles.explanationTitle}>What happens</Text>
          <Text style={styles.explanationText}>
            Tap "Update Name" — all three badges increment and flash red, even
            though Email Preview and Bio Preview didn't need the name value.
          </Text>
          <Text style={styles.explanationText}>
            This is because React Context re-renders every component that calls
            useContext() when the provider value changes, regardless of which
            property the component reads.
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
  warningCard: {
    backgroundColor: colors.errorLight,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  warningText: {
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
    backgroundColor: colors.errorLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sectionTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.error,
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
