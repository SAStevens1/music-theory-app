import { getScale } from '../scales';

describe('getScale', () => {
  it('computes C major as C D E F G A B (pitch classes)', () => {
    expect(getScale({ tonic: 0, mode: 'major' })).toEqual([0, 2, 4, 5, 7, 9, 11]);
  });

  it('computes A minor as A B C D E F G (pitch classes)', () => {
    expect(getScale({ tonic: 9, mode: 'minor' })).toEqual([9, 11, 0, 2, 4, 5, 7]);
  });

  it('computes G major correctly, including the F# scale degree', () => {
    expect(getScale({ tonic: 7, mode: 'major' })).toEqual([7, 9, 11, 0, 2, 4, 6]);
  });
});
