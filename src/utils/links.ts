import { Alert, Linking, Platform } from 'react-native';

/**
 * Safely opens an external URL (mailto:, https://, etc.).
 * Shows a friendly fallback dialog if the device or emulator has no
 * compatible app installed (for example, an emulator without a mail client).
 */
export async function openExternalLink(
  url: string,
  fallbackTitle: string,
  fallbackMessage: string,
): Promise<void> {
  try {
    await Linking.openURL(url);
  } catch {
    if (Platform.OS === 'web') {
      return;
    }
    Alert.alert(fallbackTitle, fallbackMessage, [{ text: 'OK' }]);
  }
}

export function buildMailtoUrl(email: string, subject: string): string {
  const encodedSubject = encodeURIComponent(subject);
  return `mailto:${email}?subject=${encodedSubject}`;
}
