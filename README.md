# Profile Card App — First Mobile App

A clean, responsive, accessible **Profile Card** mobile app built with **React Native (Expo SDK 58)** and **TypeScript**.

Designed as a complete beginner mobile development project covering centralized theming, external linking (`mailto:` and `https://`), dynamic font scaling, and responsive **portrait** and **landscape** layouts.

---

## Screenshots

> Rendered from the compiled Expo production web build (`npx expo export --platform web`) at mobile portrait (`390 × 844`) and landscape (`844 × 390`) viewports via GitHub Actions. You can also run this app directly on your Android or iOS device using **Expo Go**.

| Portrait (`390 × 844`) | Landscape (`844 × 390`) |
| :---: | :---: |
| ![Profile Card App - Portrait](screenshots/portrait.png) | ![Profile Card App - Landscape](screenshots/landscape.png) |

---

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) (`0.88.2`) with [Expo SDK 58](https://docs.expo.dev/) (`~58.1.5`)
- **Language:** TypeScript (`~6.0.3`, strict mode)
- **Icons:** `@expo/vector-icons` (`Ionicons`)
- **Safe Area Handling:** `react-native-safe-area-context`
- **Web Support:** `react-native-web` + `@expo/metro-runtime`

---

## Features

- **Profile Card UI:** Local bundled avatar photo, display name, role title, location, availability badge, short bio, wrapped skill chips, and action buttons for **Email** and **LinkedIn**.
- **Centralized Theme (`src/theme/theme.ts`):** Every colour, font size, line height, font weight, spacing value, border radius, shadow, and layout breakpoint is defined in one place.
- **External Linking (`src/utils/links.ts`):**
  - **Email Me** opens the device's mail app via `mailto:` (with a friendly fallback alert if an emulator has no mail client configured).
  - **LinkedIn** opens the profile URL in the device browser via `Linking.openURL`.
- **Portrait & Landscape Support:** `app.json` sets `"orientation": "default"`, and `ProfileCard.tsx` uses `useWindowDimensions()` to switch between a centered vertical card (portrait) and a split two-column card (landscape).
- **Accessible & Large Font Friendly:**
  - Never disables system font scaling (`allowFontScaling` remains enabled).
  - Automatically stacks the action buttons vertically on narrow screens or when system font scale reaches `1.3×` or higher.
  - Wrapped in `ScrollView` + `SafeAreaView` so content never clips on small screens or large font sizes.
  - Includes semantic `accessibilityRole` and `accessibilityLabel` attributes.
- **Zero Secrets:** No API keys, tokens, passwords, or `.env` files are stored in the repository.

---

## Project Structure

```text
profile-card-app/
├── assets/                          # Bundled app icons, splash & profile avatar
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── avatar.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── screenshots/                     # Rendered portrait & landscape screenshots
│   ├── landscape.png
│   └── portrait.png
├── src/
│   ├── components/
│   │   ├── ActionButton.tsx         # Accessible reusable pressable button
│   │   ├── ProfileCard.tsx          # Responsive portrait & landscape card
│   │   └── SkillChip.tsx            # Theme-styled rounded skill badge
│   ├── data/
│   │   └── profile.ts               # Edit your personal profile info here
│   ├── theme/
│   │   └── theme.ts                 # Single source of truth for colours & typography
│   └── utils/
│       └── links.ts                 # Safe external link & mailto helpers
├── .github/workflows/ci.yml         # CI: fresh clone install, typecheck, Android & web build
├── App.tsx                          # Root screen with SafeAreaProvider & ScrollView
├── app.json                         # Expo config (orientation: "default")
├── index.ts                         # Expo entry point
├── package.json
└── tsconfig.json
```

---

## How to Run Locally (Fresh Clone)

### Prerequisites

- **Node.js** (LTS `>= 22`) — [Download Node.js](https://nodejs.org/)
- **Git** — [Download Git](https://git-scm.com/)
- *(Optional)* **Expo Go** app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))
- *(Optional)* Android Studio emulator or Xcode iOS Simulator

### 1. Clone the repository

```bash
git clone https://github.com/thirumalaig17-tech/profile-card-app.git
cd profile-card-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the Expo development server

```bash
npx expo start
```

### 4. Open the app

- **Physical Phone (Expo Go):** Scan the QR code shown in the terminal with your iPhone Camera or the Expo Go app (Android). Make sure your phone and computer are on the same Wi-Fi network.
- **Android Emulator:** Press `a` in the terminal (or run `npm run android`).
- **iOS Simulator (macOS):** Press `i` in the terminal (or run `npm run ios`).
- **Web Browser:** Press `w` in the terminal (or run `npm run web`).

### Verification Commands

```bash
npm run typecheck       # Runs TypeScript type checking (tsc --noEmit)
npm run export:android  # Builds the Android JavaScript bundle
npm run export:web      # Builds the static web bundle
```

---

## Customizing Your Profile

1. **Profile details:** Open `src/data/profile.ts` and update `name`, `role`, `location`, `bio`, `skills`, `email`, and `linkedInUrl`.
2. **Profile photo:** Replace `assets/avatar.png` with your own square photo.
3. **Colours & text sizes:** Edit `src/theme/theme.ts` to update the entire app theme from one file.

---

## Submission Checklist

- [x] Mobile stack chosen and configured with official Expo setup (`React Native + Expo SDK 58`)
- [x] Starter screen replaced with Profile Card (photo, name, short bio, skill chips, Email & LinkedIn buttons)
- [x] Colours and text sizes defined in one place (`src/theme/theme.ts`)
- [x] Buttons open the email app (`mailto:`) and LinkedIn web link (`https://`)
- [x] Layout tested in both **portrait** and **landscape** (`"orientation": "default"`)
- [x] Text remains readable with larger system font sizes (scaling enabled, responsive button stacking, scrollable layout)
- [x] Fresh clone builds and exports cleanly (verified in GitHub Actions CI)
- [x] No API keys, passwords, or secrets in the repository
- [x] Public GitHub repository with README and 2 screenshots

---

## Official Setup Guide

- [Expo Official Get Started Guide](https://docs.expo.dev/get-started/create-your-first-app/)
- [React Native Linking Docs](https://reactnative.dev/docs/linking)
