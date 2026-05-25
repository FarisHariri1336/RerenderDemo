import React, { useRef, useEffect, ReactNode } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { colors } from '../../shared/theme/colors';
import { spacing } from '../../shared/theme/spacing';

type RenderTrackerProps = {
  children: ReactNode;
  label: string;
  flashColor?: string;
};

/**
 * Wraps a component and visually tracks its re-renders.
 */
export function RenderTracker({ children, label, flashColor = colors.primary }: RenderTrackerProps) {
  const renderCount = useRef(0);
  const flashAnim = useRef(new Animated.Value(0)).current;

  renderCount.current += 1;

  useEffect(() => {
    flashAnim.setValue(1);
    Animated.timing(flashAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: flashColor,
            opacity: flashAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.2],
            }),
            borderRadius: 12,
          },
        ]}
      />
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <View style={[styles.badge, { backgroundColor: flashColor }]}>
          <Text style={styles.badgeText}>{renderCount.current}</Text>
        </View>
      </View>
      <View>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 32,
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
