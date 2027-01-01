import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ProfileData } from '../data/profile';
import { theme } from '../theme/theme';
import { buildMailtoUrl, openExternalLink } from '../utils/links';
import { ActionButton } from './ActionButton';
import { SkillChip } from './SkillChip';

interface ProfileCardProps {
  profile: ProfileData;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const { width, height, fontScale } = useWindowDimensions();

  const isLandscape =
    width > height && width >= theme.layout.landscapeBreakpointWidth;
  const isCompact = width < theme.layout.stackButtonsWidth;
  const shouldStackButtons =
    isCompact || fontScale >= theme.layout.stackButtonsFontScale;

  const avatarSize = isLandscape
    ? theme.layout.avatarSizeLandscape
    : theme.layout.avatarSizePortrait;

  const handleEmailPress = () => {
    const mailtoUrl = buildMailtoUrl(profile.email, profile.emailSubject);
    void openExternalLink(
      mailtoUrl,
      'Email App Unavailable',
      `No email app was found on this device. You can reach me at ${profile.email}.`,
    );
  };

  const handleLinkedInPress = () => {
    void openExternalLink(
      profile.linkedInUrl,
      'Unable to Open Link',
      `Could not open LinkedIn. Visit ${profile.linkedInUrl} in your browser.`,
    );
  };

  const avatarElement = (
    <View
      style={[
        styles.avatarContainer,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: theme.radii.avatar,
        },
      ]}
    >
      <Image
        source={profile.photo}
        style={[
          styles.avatar,
          {
            width: avatarSize - theme.layout.avatarRingWidth * 2,
            height: avatarSize - theme.layout.avatarRingWidth * 2,
            borderRadius: theme.radii.avatar,
          },
        ]}
        resizeMode="cover"
        accessibilityLabel={`${profile.name}'s profile photo`}
      />
    </View>
  );

  const statusBadge = (
    <View style={styles.statusBadge}>
      <View style={styles.statusDot} />
      <Text style={styles.statusText}>{profile.statusLabel}</Text>
    </View>
  );

  const identityBlock = (
    <View
      style={[
        styles.identityBlock,
        isLandscape ? styles.identityBlockLandscape : styles.identityBlockPortrait,
      ]}
    >
      <Text
        style={[styles.name, isCompact && styles.nameCompact, styles.textCenter]}
        accessibilityRole="header"
      >
        {profile.name}
      </Text>
      <Text style={[styles.role, styles.textCenter]}>{profile.role}</Text>
      <View style={styles.locationRow}>
        <Ionicons
          name="location-outline"
          size={theme.fontSizes.caption + 2}
          color={theme.colors.textMuted}
          accessible={false}
        />
        <Text style={styles.locationText}>{profile.location}</Text>
      </View>
      {statusBadge}
    </View>
  );

  const detailsBlock = (
    <View style={[styles.detailsBlock, isLandscape && styles.detailsBlockLandscape]}>
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>ABOUT</Text>
        <Text style={styles.bio}>{profile.bio}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>SKILLS</Text>
        <View style={styles.chipWrap}>
          {profile.skills.map((skill) => (
            <SkillChip key={skill} label={skill} />
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      <View
        style={[
          styles.buttonGroup,
          shouldStackButtons ? styles.buttonGroupStacked : styles.buttonGroupRow,
        ]}
      >
        <ActionButton
          label="Email Me"
          iconName="mail-outline"
          variant="primary"
          onPress={handleEmailPress}
          accessibilityLabel={`Send an email to ${profile.name}`}
          style={!shouldStackButtons ? styles.flexButton : styles.fullWidthButton}
        />
        <ActionButton
          label="LinkedIn"
          iconName="logo-linkedin"
          variant="linkedIn"
          onPress={handleLinkedInPress}
          accessibilityLabel={`Open ${profile.name}'s LinkedIn profile`}
          style={!shouldStackButtons ? styles.flexButton : styles.fullWidthButton}
        />
      </View>
    </View>
  );

  if (isLandscape) {
    return (
      <View
        style={[
          styles.card,
          styles.cardLandscape,
          { maxWidth: theme.layout.maxCardWidthLandscape },
        ]}
      >
        <View style={styles.landscapeLeft}>
          <View style={styles.landscapeAccentStrip} />
          {avatarElement}
          {identityBlock}
        </View>
        <View style={styles.landscapeVerticalDivider} />
        <View style={styles.landscapeRight}>{detailsBlock}</View>
      </View>
    );
  }

  return (
    <View style={[styles.card, { maxWidth: theme.layout.maxCardWidthPortrait }]}>
      <View style={styles.banner}>
        <View style={styles.bannerCircleLarge} />
        <View style={styles.bannerCircleSmall} />
      </View>

      <View style={styles.portraitAvatarWrapper}>{avatarElement}</View>

      <View style={styles.portraitBody}>
        {identityBlock}
        <View style={styles.divider} />
        {detailsBlock}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: theme.colors.cardSurface,
    borderRadius: theme.radii.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    alignSelf: 'center',
    ...theme.shadows.card,
  },
  cardLandscape: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },

  // Portrait header banner
  banner: {
    height: theme.layout.headerBannerHeight,
    backgroundColor: theme.colors.accentBand,
    overflow: 'hidden',
    position: 'relative',
  },
  bannerCircleLarge: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: theme.colors.accentBandSecondary,
    opacity: 0.45,
    top: -64,
    right: -40,
  },
  bannerCircleSmall: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: theme.colors.primary,
    opacity: 0.5,
    bottom: -55,
    left: -20,
  },
  portraitAvatarWrapper: {
    alignItems: 'center',
    marginTop: -(theme.layout.avatarSizePortrait / 2),
    zIndex: 1,
  },
  portraitBody: {
    paddingHorizontal: theme.spacing.xxl,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.lg,
  },

  // Landscape split layout
  landscapeLeft: {
    width: theme.layout.landscapeLeftColumnWidth,
    backgroundColor: theme.colors.subtleSurface,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  landscapeAccentStrip: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: theme.colors.accentBand,
  },
  landscapeVerticalDivider: {
    width: 1,
    backgroundColor: theme.colors.border,
  },
  landscapeRight: {
    flex: 1,
    padding: theme.spacing.xxl,
    justifyContent: 'center',
  },

  // Shared avatar
  avatarContainer: {
    backgroundColor: theme.colors.avatarRing,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.avatar,
  },
  avatar: {
    backgroundColor: theme.colors.chipBackground,
  },

  // Identity
  identityBlock: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  identityBlockPortrait: {
    width: '100%',
  },
  identityBlockLandscape: {
    width: '100%',
  },
  name: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.name,
    lineHeight: theme.lineHeights.name,
    fontWeight: theme.fontWeights.extrabold,
    letterSpacing: -0.3,
  },
  nameCompact: {
    fontSize: theme.fontSizes.nameCompact,
    lineHeight: theme.lineHeights.nameCompact,
  },
  role: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.role,
    lineHeight: theme.lineHeights.role,
    fontWeight: theme.fontWeights.semibold,
  },
  textCenter: {
    textAlign: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xs / 2,
  },
  locationText: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSizes.caption,
    lineHeight: theme.lineHeights.caption,
    fontWeight: theme.fontWeights.medium,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs + 2,
    marginTop: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.statusBadge,
    backgroundColor: theme.colors.subtleSurface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.statusDot,
  },
  statusText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSizes.caption,
    lineHeight: theme.lineHeights.caption,
    fontWeight: theme.fontWeights.medium,
  },

  // Details
  detailsBlock: {
    gap: theme.spacing.lg,
  },
  detailsBlockLandscape: {
    gap: theme.spacing.md,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionLabel: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSizes.sectionLabel,
    lineHeight: theme.lineHeights.sectionLabel,
    fontWeight: theme.fontWeights.bold,
    letterSpacing: 1.1,
  },
  bio: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSizes.body,
    lineHeight: theme.lineHeights.body,
    fontWeight: theme.fontWeights.regular,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    width: '100%',
  },

  // Buttons
  buttonGroup: {
    gap: theme.spacing.md,
  },
  buttonGroupRow: {
    flexDirection: 'row',
  },
  buttonGroupStacked: {
    flexDirection: 'column',
  },
  flexButton: {
    flex: 1,
  },
  fullWidthButton: {
    width: '100%',
  },
});
