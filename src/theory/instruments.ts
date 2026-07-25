import { Midi } from './notes';

export interface Instrument {
  id: string;
  name: string;
  category: 'guitar' | 'bass';
  /** Open-string MIDI notes, index 0 = lowest-pitched (thickest) string. */
  tuning: Midi[];
}

export const INSTRUMENTS: Record<string, Instrument> = {
  guitar6: {
    id: 'guitar6',
    name: '6-String Guitar (Standard)',
    category: 'guitar',
    tuning: [40, 45, 50, 55, 59, 64], // E2 A2 D3 G3 B3 E4
  },
  guitar7: {
    id: 'guitar7',
    name: '7-String Guitar',
    category: 'guitar',
    tuning: [35, 40, 45, 50, 55, 59, 64], // B1 E2 A2 D3 G3 B3 E4
  },
  guitar8: {
    id: 'guitar8',
    name: '8-String Guitar',
    category: 'guitar',
    tuning: [30, 35, 40, 45, 50, 55, 59, 64], // F#1 B1 E2 A2 D3 G3 B3 E4
  },
  bass4: {
    id: 'bass4',
    name: '4-String Bass',
    category: 'bass',
    tuning: [28, 33, 38, 43], // E1 A1 D2 G2
  },
  bass5: {
    id: 'bass5',
    name: '5-String Bass',
    category: 'bass',
    tuning: [23, 28, 33, 38, 43], // B0 E1 A1 D2 G2
  },
};

export const INSTRUMENT_LIST: Instrument[] = Object.values(INSTRUMENTS);
