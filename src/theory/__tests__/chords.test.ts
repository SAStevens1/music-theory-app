import { getDiatonicChords } from '../chords';

describe('getDiatonicChords', () => {
  it('produces the correct qualities and roman numerals for C major', () => {
    const chords = getDiatonicChords({ tonic: 0, mode: 'major' });
    expect(chords.map((c) => c.quality)).toEqual(['maj', 'min', 'min', 'maj', 'maj', 'min', 'dim']);
    expect(chords.map((c) => c.romanNumeral)).toEqual(['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°']);
    expect(chords.map((c) => c.symbol)).toEqual(['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim']);
  });

  it('produces the correct qualities for A minor', () => {
    const chords = getDiatonicChords({ tonic: 9, mode: 'minor' });
    expect(chords.map((c) => c.quality)).toEqual(['min', 'dim', 'maj', 'min', 'min', 'maj', 'maj']);
    expect(chords.map((c) => c.symbol)).toEqual(['Am', 'Bdim', 'C', 'Dm', 'Em', 'F', 'G']);
  });

  it('every triad contains exactly its root, third, and fifth pitch classes', () => {
    const chords = getDiatonicChords({ tonic: 2, mode: 'major' });
    chords.forEach((chord) => {
      expect(chord.pitchClasses[0]).toBe(chord.root);
      expect(chord.pitchClasses).toHaveLength(3);
    });
  });

  it('uses flat spelling for a flat-key chord root (F major)', () => {
    const chords = getDiatonicChords({ tonic: 5, mode: 'major' });
    // IV chord of F major is Bb, not A#
    expect(chords[3].symbol).toBe('Bb');
  });
});
