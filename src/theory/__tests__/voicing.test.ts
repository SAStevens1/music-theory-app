import { findChordVoicings, findNoteFingering, MAX_FRET } from '../voicing';
import { INSTRUMENTS, INSTRUMENT_LIST } from '../instruments';
import { getDiatonicChords } from '../chords';
import { pitchClassOf } from '../notes';

describe('findChordVoicings', () => {
  it('returns only valid, playable voicings for a C major triad on every instrument', () => {
    const cMajor = getDiatonicChords({ tonic: 0, mode: 'major' })[0];
    INSTRUMENT_LIST.forEach((instrument) => {
      const voicings = findChordVoicings(instrument, cMajor.pitchClasses, cMajor.root);
      expect(voicings.length).toBeGreaterThan(0);
      voicings.forEach((voicing) => {
        expect(voicing.frets).toHaveLength(instrument.tuning.length);

        const soundingFrets = voicing.frets
          .map((f, i) => ({ fret: f.fret, stringIndex: i }))
          .filter((e): e is { fret: number; stringIndex: number } => e.fret !== null);

        // At least 2 strings sounding.
        expect(soundingFrets.length).toBeGreaterThanOrEqual(2);

        // Every sounded note must be a chord tone.
        soundingFrets.forEach(({ fret, stringIndex }) => {
          const pc = pitchClassOf(instrument.tuning[stringIndex] + fret);
          expect(cMajor.pitchClasses).toContain(pc);
        });

        // Fretted (non-open) span must be playable.
        const frettedOnly = soundingFrets.map((e) => e.fret).filter((f) => f > 0);
        if (frettedOnly.length > 0) {
          expect(Math.max(...frettedOnly) - Math.min(...frettedOnly)).toBeLessThanOrEqual(4);
        }
      });
    });
  });

  it('prefers a voicing with the root in the bass when possible (6-string guitar, open C)', () => {
    const cMajor = getDiatonicChords({ tonic: 0, mode: 'major' })[0];
    const [best] = findChordVoicings(INSTRUMENTS.guitar6, cMajor.pitchClasses, cMajor.root);
    const soundingFrets = best.frets
      .map((f, i) => ({ fret: f.fret, stringIndex: i }))
      .filter((e): e is { fret: number; stringIndex: number } => e.fret !== null);
    const bass = soundingFrets[0];
    const bassPc = pitchClassOf(INSTRUMENTS.guitar6.tuning[bass.stringIndex] + bass.fret);
    expect(bassPc).toBe(cMajor.root);
  });

  it('works for a triad on 4-string bass, an instrument with fewer strings than chord tones + spare', () => {
    const gMajor = getDiatonicChords({ tonic: 7, mode: 'major' })[0];
    const voicings = findChordVoicings(INSTRUMENTS.bass4, gMajor.pitchClasses, gMajor.root);
    expect(voicings.length).toBeGreaterThan(0);
  });

  it('works for a triad on 8-string guitar', () => {
    const eMajor = getDiatonicChords({ tonic: 4, mode: 'major' })[0];
    const voicings = findChordVoicings(INSTRUMENTS.guitar8, eMajor.pitchClasses, eMajor.root);
    expect(voicings.length).toBeGreaterThan(0);
    voicings.forEach((v) => expect(v.frets).toHaveLength(8));
  });
});

describe('findNoteFingering', () => {
  it('finds a low-fret fingering for every instrument and pitch class', () => {
    INSTRUMENT_LIST.forEach((instrument) => {
      for (let pc = 0; pc < 12; pc++) {
        const fingering = findNoteFingering(instrument, pc);
        expect(fingering.fret).toBeGreaterThanOrEqual(0);
        expect(fingering.fret).toBeLessThanOrEqual(MAX_FRET);
        const soundedPc = pitchClassOf(instrument.tuning[fingering.stringIndex] + fingering.fret);
        expect(soundedPc).toBe(pc);
      }
    });
  });
});
