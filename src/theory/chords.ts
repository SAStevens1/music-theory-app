import { Key, PitchClass, noteNameInKey } from './notes';
import { getScale } from './scales';

export type ChordQuality = 'maj' | 'min' | 'dim' | 'aug';

export interface Chord {
  root: PitchClass;
  quality: ChordQuality;
  pitchClasses: PitchClass[];
  romanNumeral: string;
  symbol: string;
}

const ROMAN_BASE = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const QUALITY_SUFFIX: Record<ChordQuality, string> = { maj: '', min: 'm', dim: 'dim', aug: 'aug' };

function intervalFromRoot(root: PitchClass, other: PitchClass): number {
  return ((other - root) % 12 + 12) % 12;
}

function classifyTriad(thirdInterval: number, fifthInterval: number): ChordQuality {
  if (thirdInterval === 4 && fifthInterval === 7) return 'maj';
  if (thirdInterval === 3 && fifthInterval === 7) return 'min';
  if (thirdInterval === 3 && fifthInterval === 6) return 'dim';
  if (thirdInterval === 4 && fifthInterval === 8) return 'aug';
  throw new Error(`Unrecognized triad interval pattern: third=${thirdInterval}, fifth=${fifthInterval}`);
}

function romanNumeral(degreeIndex: number, quality: ChordQuality): string {
  let roman = ROMAN_BASE[degreeIndex];
  if (quality === 'min' || quality === 'dim') roman = roman.toLowerCase();
  if (quality === 'dim') roman += '°';
  if (quality === 'aug') roman += '+';
  return roman;
}

/** The 7 diatonic triads for a key, built by stacking scale degrees (i, i+2, i+4). */
export function getDiatonicChords(key: Key): Chord[] {
  const scale = getScale(key);
  return scale.map((root, degreeIndex) => {
    const third = scale[(degreeIndex + 2) % 7];
    const fifth = scale[(degreeIndex + 4) % 7];
    const thirdInterval = intervalFromRoot(root, third);
    const fifthInterval = intervalFromRoot(root, fifth);
    const quality = classifyTriad(thirdInterval, fifthInterval);
    return {
      root,
      quality,
      pitchClasses: [root, third, fifth],
      romanNumeral: romanNumeral(degreeIndex, quality),
      symbol: noteNameInKey(root, key) + QUALITY_SUFFIX[quality],
    };
  });
}
