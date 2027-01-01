import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme/theme';

interface SkillChipProps {
  label: string;
}

export function SkillChip({ label }: SkillChipProps) {
  return (
    <View style={styles.chip} accessible accessibilityLabel={`Skill: ${label}`}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: theme.colors.chipBackground,
    borderColor: theme.colors.chipBorder,
    borderWidth: 1,
    borderRadius: theme.radii.chip,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    maxWidth: '100%',
  },
  label: {
    color: theme.colors.chipText,
    fontSize: theme.fontSizes.chip,
    lineHeight: theme.lineHeights.chip,
    fontWeight: theme.fontWeights.semibold,
    flexShrink: 1,
  },
});
