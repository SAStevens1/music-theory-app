import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Text as SvgText } from 'react-native-svg';
import { Instrument } from '../theory/instruments';
import { PitchClass, pitchClassOf } from '../theory/notes';
import { FrettedNote } from '../theory/voicing';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

export type Handedness = 'right' | 'left';

interface FretboardDiagramProps {
  instrument: Instrument;
  voicing: FrettedNote[]; // index-aligned with instrument.tuning, low string first
  rootPitchClass: PitchClass;
  chordPitchClasses?: PitchClass[]; // enables interval labels (R, 3, 5, ...) on dots
  handedness: Handedness;
  label?: string;
}

const WIDTH = 260;
const HEIGHT_PER_FRET = 48;
const TOP_MARGIN = 56;
const BOTTOM_PADDING = 20;
const SIDE_MARGIN = 24;
const WINDOW_MIN_ROWS = 5;
const NUT_THRESHOLD = 3;

function intervalLabel(pitchClass: PitchClass, root: PitchClass, chordPitchClasses?: PitchClass[]): string {
  if (!chordPitchClasses) return '';
  const semitones = ((pitchClass - root) % 12 + 12) % 12;
  switch (semitones) {
    case 0: return 'R';
    case 3: return 'b3';
    case 4: return '3';
    case 6: return 'b5';
    case 7: return '5';
    case 8: return '#5';
    case 10: return 'b7';
    case 11: return '7';
    default: return '';
  }
}

export function FretboardDiagram({
  instrument,
  voicing,
  rootPitchClass,
  chordPitchClasses,
  handedness,
  label,
}: FretboardDiagramProps) {
  const { colors } = useTheme();
  const numStrings = instrument.tuning.length;

  const frettedPositions = voicing.map((v) => v.fret).filter((f): f is number => f !== null && f > 0);
  const minFretted = frettedPositions.length ? Math.min(...frettedPositions) : null;
  const maxFretted = frettedPositions.length ? Math.max(...frettedPositions) : null;

  const openPosition = minFretted === null || minFretted <= NUT_THRESHOLD;
  const startFret = openPosition ? 1 : (minFretted as number);
  const rows = Math.max(WINDOW_MIN_ROWS, (maxFretted ?? startFret) - startFret + 1);

  const height = TOP_MARGIN + rows * HEIGHT_PER_FRET + BOTTOM_PADDING;
  const usableWidth = WIDTH - 2 * SIDE_MARGIN;
  const colSpacing = numStrings > 1 ? usableWidth / (numStrings - 1) : 0;

  // Right-handed: lowest string (index 0) on the left. Left-handed: lowest string on the right.
  // Only the horizontal column order changes; frets still run top-to-bottom for both.
  const displayOrder = handedness === 'right' ? [...Array(numStrings).keys()] : [...Array(numStrings).keys()].reverse();
  const colX = (stringIndex: number) => SIDE_MARGIN + displayOrder.indexOf(stringIndex) * colSpacing;

  const fretDotY = (fret: number) => TOP_MARGIN + (fret - startFret + 0.5) * HEIGHT_PER_FRET;
  const fretLineY = (fret: number) => TOP_MARGIN + (fret - startFret) * HEIGHT_PER_FRET;

  return (
    <View style={styles.container}>
      {label ? <Text style={[styles.label, { color: colors.text }]}>{label}</Text> : null}
      <Svg width={WIDTH} height={height}>
        {openPosition ? (
          <Line x1={SIDE_MARGIN} y1={TOP_MARGIN} x2={WIDTH - SIDE_MARGIN} y2={TOP_MARGIN} stroke={colors.fretboardNut} strokeWidth={5} />
        ) : (
          <>
            <Line x1={SIDE_MARGIN} y1={TOP_MARGIN} x2={WIDTH - SIDE_MARGIN} y2={TOP_MARGIN} stroke={colors.fretboardFretLine} strokeWidth={2} />
            <SvgText
              x={SIDE_MARGIN - 6}
              y={TOP_MARGIN + HEIGHT_PER_FRET / 2 + 4}
              fontSize={12}
              fontFamily={MONO_FONT}
              fill={colors.fretboardLabel}
              textAnchor="end"
            >
              {`${startFret}FR`}
            </SvgText>
          </>
        )}

        {Array.from({ length: rows }, (_, i) => i + 1).map((i) => (
          <Line
            key={`fret-${i}`}
            x1={SIDE_MARGIN}
            y1={fretLineY(startFret + i)}
            x2={WIDTH - SIDE_MARGIN}
            y2={fretLineY(startFret + i)}
            stroke={colors.fretboardFretLine}
            strokeWidth={1}
          />
        ))}

        {instrument.tuning.map((openMidi, stringIndex) => {
          const x = colX(stringIndex);
          const note = voicing[stringIndex];
          const strokeWidth = 1.25 + (numStrings - stringIndex) * 0.25;
          return (
            <React.Fragment key={`string-${stringIndex}`}>
              <Line
                x1={x}
                y1={TOP_MARGIN}
                x2={x}
                y2={TOP_MARGIN + rows * HEIGHT_PER_FRET}
                stroke={colors.fretboardString}
                strokeWidth={strokeWidth}
              />
              {note.fret === null && (
                <SvgText x={x} y={TOP_MARGIN - 26} fontSize={16} fontFamily={MONO_FONT} fill={colors.danger} textAnchor="middle">
                  X
                </SvgText>
              )}
              {note.fret === 0 && (
                <Circle cx={x} cy={TOP_MARGIN - 20} r={7} stroke={colors.fretboardOpenRing} strokeWidth={2} fill="none" />
              )}
              {note.fret !== null && note.fret > 0 && (
                <React.Fragment>
                  <Circle
                    cx={x}
                    cy={fretDotY(note.fret)}
                    r={12}
                    fill={pitchClassOf(openMidi + note.fret) === rootPitchClass ? colors.fretboardDotRoot : colors.fretboardDotOther}
                  />
                  <SvgText
                    x={x}
                    y={fretDotY(note.fret) + 4}
                    fontSize={11}
                    fontFamily={MONO_FONT}
                    fill={pitchClassOf(openMidi + note.fret) === rootPitchClass ? colors.onPrimary : colors.fretboardDotOtherText}
                    textAnchor="middle"
                  >
                    {intervalLabel(pitchClassOf(openMidi + note.fret), rootPitchClass, chordPitchClasses)}
                  </SvgText>
                </React.Fragment>
              )}
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 18, fontWeight: '600', marginBottom: 6, fontFamily: MONO_FONT, letterSpacing: 1 },
});
