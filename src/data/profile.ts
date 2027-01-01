import { ImageSourcePropType } from 'react-native';

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  statusLabel: string;
  bio: string;
  photo: ImageSourcePropType;
  skills: readonly string[];
  email: string;
  emailSubject: string;
  linkedInUrl: string;
  githubUrl: string;
}

/**
 * Update these fields with your own personal details before submitting.
 * Never store passwords, tokens, or API keys in this file.
 */
export const profileData: ProfileData = {
  name: 'Thirumalai G',
  role: 'Software & Mobile Developer',
  location: 'India',
  statusLabel: 'Open to opportunities',
  bio: 'Building clean cross-platform mobile apps, Python automation tools, and security-focused software. Always learning and turning ideas into reliable products.',
  photo: require('../../assets/avatar.png'),
  skills: [
    'React Native',
    'Expo',
    'TypeScript',
    'Python',
    'Cybersecurity',
    'Data Analysis',
    'Git & GitHub',
  ],
  // Replace with your real email address and LinkedIn profile URL
  email: 'thirumalai.dev@example.com',
  emailSubject: 'Hello from your Profile Card App',
  linkedInUrl: 'https://www.linkedin.com/in/thirumalai-g/',
  githubUrl: 'https://github.com/thirumalaig17-tech',
};
