import { pitchClassOf, transpose, noteNameInKey } from '../notes';

describe('pitchClassOf', () => {
  it('reduces MIDI notes to 0-11 pitch classes', () => {
    expect(pitchClassOf(60)).toBe(0); // C4
    expect(pitchClassOf(40)).toBe(4); // E2
    expect(pitchClassOf(-1)).toBe(11); // handles negative input
  });
});

describe('transpose', () => {
  it('wraps around the octave in both directions', () => {
    expect(transpose(11, 2)).toBe(1);
    expect(transpose(0, -1)).toBe(11);
  });
});

describe('noteNameInKey', () => {
  it('spells sharp keys with sharps', () => {
    expect(noteNameInKey(6, { tonic: 7, mode: 'major' })).toBe('F#'); // G major
  });

  it('spells flat keys with flats', () => {
    expect(noteNameInKey(10, { tonic: 5, mode: 'major' })).toBe('Bb'); // F major
  });

  it('spells minor keys using their relative major signature', () => {
    expect(noteNameInKey(3, { tonic: 2, mode: 'minor' })).toBe('Eb'); // D minor (relative F major)
  });
});
