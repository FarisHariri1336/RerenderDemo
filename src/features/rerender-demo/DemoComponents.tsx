import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFormContext } from './DemoContext';
import { useDemoStore } from './demoStore';
import { RenderTracker } from './RenderTracker';
import { colors } from '../../shared/theme/colors';
import { spacing } from '../../shared/theme/spacing';

// ─── CONTEXT-BASED COMPONENTS ──────────────────────────────────────
// Each reads ONE field but re-renders when ANY field changes.

export function ContextNameDisplay() {
  const { name } = useFormContext();

  return (
    <RenderTracker label="Name Preview" flashColor={colors.error}>
      <View style={styles.valueRow}>
        <Text style={styles.fieldLabel}>Name:</Text>
        <Text style={styles.fieldValue}>{name}</Text>
      </View>
    </RenderTracker>
  );
}

export function ContextEmailDisplay() {
  const { email } = useFormContext();

  return (
    <RenderTracker label="Email Preview" flashColor={colors.error}>
      <View style={styles.valueRow}>
        <Text style={styles.fieldLabel}>Email:</Text>
        <Text style={styles.fieldValue}>{email}</Text>
      </View>
    </RenderTracker>
  );
}

export function ContextBioDisplay() {
  const { bio } = useFormContext();

  return (
    <RenderTracker label="Bio Preview" flashColor={colors.error}>
      <View style={styles.valueRow}>
        <Text style={styles.fieldLabel}>Bio:</Text>
        <Text style={styles.fieldValue}>{bio}</Text>
      </View>
    </RenderTracker>
  );
}

// ─── ZUSTAND-BASED COMPONENTS ──────────────────────────────────────
// Each uses a selector — only re-renders when its specific field changes.

export function ZustandNameDisplay() {
  const name = useDemoStore((s) => s.name);

  return (
    <RenderTracker label="Name Preview" flashColor={colors.success}>
      <View style={styles.valueRow}>
        <Text style={styles.fieldLabel}>Name:</Text>
        <Text style={styles.fieldValue}>{name}</Text>
      </View>
    </RenderTracker>
  );
}

export function ZustandEmailDisplay() {
  const email = useDemoStore((s) => s.email);

  return (
    <RenderTracker label="Email Preview" flashColor={colors.success}>
      <View style={styles.valueRow}>
        <Text style={styles.fieldLabel}>Email:</Text>
        <Text style={styles.fieldValue}>{email}</Text>
      </View>
    </RenderTracker>
  );
}

export function ZustandBioDisplay() {
  const bio = useDemoStore((s) => s.bio);

  return (
    <RenderTracker label="Bio Preview" flashColor={colors.success}>
      <View style={styles.valueRow}>
        <Text style={styles.fieldLabel}>Bio:</Text>
        <Text style={styles.fieldValue}>{bio}</Text>
      </View>
    </RenderTracker>
  );
}

const styles = StyleSheet.create({
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  fieldLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '600',
    minWidth: 50,
  },
  fieldValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flexShrink: 1,
  },
});
