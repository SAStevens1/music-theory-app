# Music Theory Explorer

A self-contained mobile app for exploring music theory on a fretted instrument. Pick a key, see its scale and diatonic chord progression, choose your instrument, and tap any note or chord to see a fretting diagram — in both right- and left-handed orientations.

Built as a portfolio project: no backend, no account, no app store dependency — just an installable Android APK that works fully offline.

## Features

- **12 major and 12 minor keys**, each showing its 7 scale notes and 7 diatonic triads (I–vii°) with correct roman numerals and chord symbols (with key-appropriate sharp/flat spelling).
- **5 instruments**: 6-, 7-, and 8-string guitar, and 4- and 5-string bass, each with standard tuning.
- **Tap any note or chord** to see a fretboard finger chart computed for the current instrument — including up to 3 alternate voicings for chords.
- **Right- and left-handed diagrams**, toggleable at any time.

## How the fingering algorithm works

The interesting part of this project is `src/theory/voicing.ts`: given an instrument's tuning and a chord's pitch classes, it searches for playable fingerings rather than looking them up from a fixed chord-shape library. That means it works uniformly across 4-, 5-, 6-, 7-, and 8-string instruments with no per-instrument special-casing.

- For each string, it precomputes which frets (0–12) sound a note in the chord.
- It then does a depth-first search across strings, pruning any branch where the fretted (non-open) notes would span more than 4 frets — an approximation of what a hand can physically stretch to. Open strings and muted strings are exempt from that span check, since they cost no stretch.
- Every valid fingering is scored by: root note in the bass, number of distinct chord tones sounded, number of strings played, neck position, fret span, and open-string count — then the top 3 are kept.
- Left- vs. right-handed rendering is purely a display-time concern: the same voicing data is drawn with the string column order reversed, not recomputed.

The whole theory engine (`src/theory/`) is plain, dependency-free TypeScript with no React imports, so it's unit-tested directly with Jest (`npm test`) — including invariant checks like "every sounded note is actually a chord tone" across all 5 instruments.

## Tech stack

- [Expo](https://expo.dev) (React Native) + TypeScript
- [react-native-svg](https://github.com/software-mansion/react-native-svg) for the fretboard diagrams
- Jest for the theory engine's unit tests
- [EAS Build](https://docs.expo.dev/build/introduction/) for producing the standalone Android APK

## Running it

```bash
npm install
npm test        # theory engine unit tests
npx expo start  # local dev server (requires a compatible Expo Go build, or use a dev build)
```

## Building the Android APK

```bash
npx eas-cli build --platform android --profile preview
```

This produces a standalone `.apk` you can sideload directly onto any Android device — no Play Store required. Enable "Install unknown apps" for your file manager/browser, then open the downloaded APK.

## iOS

Not built yet. Apple doesn't allow the same "download and sideload" flow — running a non-App-Store build on an iPhone requires either signing with a personal Apple ID through Xcode (limited to your own registered devices, re-signs every 7 days) or a paid Apple Developer account for longer-lived distribution. Since the app itself is fully cross-platform (Expo/React Native), an iOS build is just `eas build --platform ios` away whenever that trade-off is worth making.

## Scope / known simplifications

- Diatonic chords are triads only (no 7ths yet) and cover major and natural minor keys.
- Note spelling picks sharps or flats based on the key's standard signature; it doesn't attempt exact traditional spelling in the rare double-sharp/flat edge cases (e.g. F# major's 7th degree is displayed as F rather than E♯).
