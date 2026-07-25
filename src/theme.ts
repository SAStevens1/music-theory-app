import { Platform } from 'react-native';

export const MONO_FONT = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  mutedText: string;
  primary: string;
  onPrimary: string;
  danger: string;
  backdrop: string;

  fretboardString: string;
  fretboardFretLine: string;
  fretboardNut: string;
  fretboardLabel: string;
  fretboardOpenRing: string;
  fretboardDotRoot: string;
  fretboardDotOther: string;
  fretboardDotOtherText: string;
}

// Gunmetal chassis + HUD-cyan accent, in the spirit of a mecha cockpit readout.
export const lightColors: ThemeColors = {
  background: '#eef1f3',
  surface: '#f7f9fa',
  surfaceAlt: '#dde3e7',
  border: '#b6c0c7',
  text: '#141a1e',
  mutedText: '#5b6670',
  primary: '#0f7a75',
  onPrimary: '#ffffff',
  danger: '#c0392b',
  backdrop: 'rgba(10,13,16,0.55)',

  fretboardString: '#3a4550',
  fretboardFretLine: '#aab4bb',
  fretboardNut: '#141a1e',
  fretboardLabel: '#5b6670',
  fretboardOpenRing: '#3a4550',
  fretboardDotRoot: '#0f7a75',
  fretboardDotOther: '#3a4550',
  fretboardDotOtherText: '#f7f9fa',
};

export const darkColors: ThemeColors = {
  background: '#0a0d10',
  surface: '#12171c',
  surfaceAlt: '#1b2229',
  border: '#2a333c',
  text: '#e7edf1',
  mutedText: '#7c8994',
  primary: '#4fd6d1',
  onPrimary: '#06090b',
  danger: '#ff4d4d',
  backdrop: 'rgba(0,0,0,0.75)',

  fretboardString: '#8b96a0',
  fretboardFretLine: '#3a444d',
  fretboardNut: '#e7edf1',
  fretboardLabel: '#8b96a0',
  fretboardOpenRing: '#8b96a0',
  fretboardDotRoot: '#4fd6d1',
  fretboardDotOther: '#2a333c',
  fretboardDotOtherText: '#e7edf1',
};
