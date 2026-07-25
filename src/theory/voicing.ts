import { Instrument } from './instruments';
import { PitchClass, pitchClassOf } from './notes';

export const MAX_FRET = 12;
const MAX_SPAN = 4;
const MAX_RESULTS = 3;

/** One string's sounding state: null = muted, 0 = open, N = fretted at N. */
export interface FrettedNote {
  fret: number | null;
}

export interface Voicing {
  /** Index-aligned with instrument.tuning (index 0 = lowest string). */
  frets: FrettedNote[];
}

export interface NoteFingering {
  stringIndex: number;
  fret: number;
}

type ScoreTuple = [number, number, number, number, number, number];

function scoreVoicing(
  instrument: Instrument,
  chordPitchClasses: PitchClass[],
  rootPitchClass: PitchClass,
  frets: (number | null)[]
): ScoreTuple {
  const soundingIndices = frets
    .map((fret, stringIndex) => ({ fret, stringIndex }))
    .filter((entry): entry is { fret: number; stringIndex: number } => entry.fret !== null);

  const bassEntry = soundingIndices[0]; // lowest sounding string = lowest index by convention
  const bassPitchClass = bassEntry ? pitchClassOf(instrument.tuning[bassEntry.stringIndex] + bassEntry.fret) : null;
  const bassIsRoot = bassPitchClass === rootPitchClass ? 1 : 0;

  const soundedPitchClasses = new Set(
    soundingIndices.map((e) => pitchClassOf(instrument.tuning[e.stringIndex] + e.fret))
  );
  const distinctChordTonesSounded = chordPitchClasses.filter((pc) => soundedPitchClasses.has(pc)).length;

  const frettedPositions = soundingIndices.map((e) => e.fret).filter((f) => f > 0);
  const maxFret = frettedPositions.length ? Math.max(...frettedPositions) : 0;
  const minFret = frettedPositions.length ? Math.min(...frettedPositions) : 0;
  const span = frettedPositions.length ? maxFret - minFret : 0;
  const openStringCount = soundingIndices.filter((e) => e.fret === 0).length;

  return [bassIsRoot, distinctChordTonesSounded, soundingIndices.length, -maxFret, -span, openStringCount];
}

function compareScores(a: ScoreTuple, b: ScoreTuple): number {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return b[i] - a[i];
  }
  return 0;
}

function candidatesForString(openMidi: number, chordPitchClasses: Set<PitchClass>): (number | null)[] {
  const candidates: (number | null)[] = [null];
  for (let fret = 0; fret <= MAX_FRET; fret++) {
    if (chordPitchClasses.has(pitchClassOf(openMidi + fret))) candidates.push(fret);
  }
  return candidates;
}

/**
 * Finds up to MAX_RESULTS playable fingerings for a chord on the given instrument,
 * ranked best-first (root in the bass, most chord tones sounded, lowest/tightest position).
 */
export function findChordVoicings(
  instrument: Instrument,
  chordPitchClasses: PitchClass[],
  rootPitchClass: PitchClass
): Voicing[] {
  const pcSet = new Set(chordPitchClasses);
  const candidates = instrument.tuning.map((open) => candidatesForString(open, pcSet));
  const numStrings = instrument.tuning.length;
  const chosen: (number | null)[] = new Array(numStrings).fill(null);
  const results: { frets: (number | null)[]; score: ScoreTuple }[] = [];

  function dfs(stringIndex: number, minFretted: number, maxFretted: number): void {
    if (stringIndex === numStrings) {
      const soundingCount = chosen.filter((f) => f !== null).length;
      if (soundingCount >= 2) {
        results.push({ frets: chosen.slice(), score: scoreVoicing(instrument, chordPitchClasses, rootPitchClass, chosen) });
      }
      return;
    }
    for (const fret of candidates[stringIndex]) {
      chosen[stringIndex] = fret;
      if (fret === null || fret === 0) {
        dfs(stringIndex + 1, minFretted, maxFretted);
      } else {
        const newMin = Math.min(minFretted, fret);
        const newMax = Math.max(maxFretted, fret);
        if (newMax - newMin <= MAX_SPAN) {
          dfs(stringIndex + 1, newMin, newMax);
        }
      }
    }
    chosen[stringIndex] = null;
  }

  dfs(0, Infinity, -Infinity);
  results.sort((a, b) => compareScores(a.score, b.score));
  return results.slice(0, MAX_RESULTS).map((r) => ({ frets: r.frets.map((fret) => ({ fret })) }));
}

/** Lowest-fret fingering for a single pitch class, for scale-note (non-chord) taps. */
export function findNoteFingering(instrument: Instrument, pitchClass: PitchClass): NoteFingering {
  let best: NoteFingering | null = null;
  instrument.tuning.forEach((open, stringIndex) => {
    for (let fret = 0; fret <= MAX_FRET; fret++) {
      if (pitchClassOf(open + fret) === pitchClass) {
        if (!best || fret < best.fret) {
          best = { stringIndex, fret };
        }
        break;
      }
    }
  });
  if (!best) {
    throw new Error(`No fingering found for pitch class ${pitchClass} on ${instrument.id}`);
  }
  return best;
}

/** Converts a single-note fingering into a full per-string voicing (all other strings muted). */
export function noteFingeringToVoicing(instrument: Instrument, fingering: NoteFingering): FrettedNote[] {
  return instrument.tuning.map((_, stringIndex) => ({
    fret: stringIndex === fingering.stringIndex ? fingering.fret : null,
  }));
}
