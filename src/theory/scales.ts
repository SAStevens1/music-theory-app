import { Key, PitchClass, transpose } from './notes';

export const SCALE_INTERVALS: Record<Key['mode'], number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10], // natural minor
};

/** Returns the 7 pitch classes of the key's scale, starting from the tonic. */
export function getScale(key: Key): PitchClass[] {
  return SCALE_INTERVALS[key.mode].map((interval) => transpose(key.tonic, interval));
}
