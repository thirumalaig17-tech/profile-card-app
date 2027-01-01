import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { theme } from '../theme/theme';

type ButtonVariant = 'primary' | 'linkedIn';

interface ActionButtonProps {
  label: string;
  iconName: React.ComponentProps<typeof Ionicons>['name'];
  variant: ButtonVariant;
  onPress: () => void;
  accessibilityLabel: string;
  style?: ViewStyle;
}

export function ActionButton({
  label,
  iconName,
  variant,
  onPress,
  accessibilityLabel,
  style,
}: ActionButtonProps) {
  const baseColor =
    variant === 'linkedIn' ? theme.colors.linkedIn : theme.colors.primary;
  const pressedColor =
    variant === 'linkedIn'
      ? theme.colors.linkedInPressed
      : theme.colors.primaryPressed;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      android_ripple={{ color: pressedColor }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? pressedColor : baseColor },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Ionicons
        name={iconName}
        size={theme.fontSizes.button + 3}
        color={theme.colors.textOnPrimary}
        accessible={false}
      />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.layout.touchTargetMinHeight,
    borderRadius: theme.radii.button,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    ...theme.shadows.button,
  },
  pressed: {
    opacity: 0.94,
    transform: [{ scale: 0.985 }],
  },
  label: {
    color: theme.colors.textOnPrimary,
    fontSize: theme.fontSizes.button,
    lineHeight: theme.lineHeights.button,
    fontWeight: theme.fontWeights.semibold,
    textAlign: 'center',
    flexShrink: 1,
  },
});
