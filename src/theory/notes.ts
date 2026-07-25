export type PitchClass = number; // 0-11, 0 = C
export type Midi = number; // absolute semitone, standard MIDI note number (C4 = 60)
export type Mode = 'major' | 'minor';

export interface Key {
  tonic: PitchClass;
  mode: Mode;
}

export const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export function pitchClassOf(midi: Midi): PitchClass {
  return ((midi % 12) + 12) % 12;
}

export function transpose(pitchClass: PitchClass, interval: number): PitchClass {
  return ((pitchClass + interval) % 12 + 12) % 12;
}

// Major keys whose standard key signature uses flats (F, Bb, Eb, Ab, Db, Gb).
const FLAT_MAJOR_TONICS = new Set<PitchClass>([5, 10, 3, 8, 1, 6]);

function keyPrefersFlats(key: Key): boolean {
  const relativeMajorTonic = key.mode === 'major' ? key.tonic : transpose(key.tonic, 3);
  return FLAT_MAJOR_TONICS.has(relativeMajorTonic);
}

/** Display-only spelling. Picks sharp or flat names based on the key's signature. */
export function noteNameInKey(pitchClass: PitchClass, key: Key): string {
  return keyPrefersFlats(key) ? FLAT_NAMES[pitchClass] : SHARP_NAMES[pitchClass];
}

export function noteName(pitchClass: PitchClass): string {
  return SHARP_NAMES[pitchClass];
}
