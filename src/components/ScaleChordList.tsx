import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Key, PitchClass, noteNameInKey } from '../theory/notes';
import { getScale } from '../theory/scales';
import { Chord, getDiatonicChords } from '../theory/chords';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

interface ScaleChordListProps {
  musicKey: Key;
  onSelectNote: (pitchClass: PitchClass) => void;
  onSelectChord: (chord: Chord) => void;
}

export function ScaleChordList({ musicKey, onSelectNote, onSelectChord }: ScaleChordListProps) {
  const scale = getScale(musicKey);
  const chords = getDiatonicChords(musicKey);
  const { colors } = useTheme();

  return (
    <View>
      <Text style={[styles.sectionTitle, { color: colors.text, borderBottomColor: colors.border }]}>Scale</Text>
      <View style={styles.noteRow}>
        {scale.map((pitchClass, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.noteChip, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
            onPress={() => onSelectNote(pitchClass)}
          >
            <Text style={[styles.noteChipText, { color: colors.text }]}>{noteNameInKey(pitchClass, musicKey)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text, borderBottomColor: colors.border }]}>Chord Progression</Text>
      <View style={styles.chordList}>
        {chords.map((chord, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.chordRow, { backgroundColor: colors.surface, borderColor: colors.border, borderLeftColor: colors.primary }]}
            onPress={() => onSelectChord(chord)}
          >
            <Text style={[styles.romanNumeral, { color: colors.mutedText }]}>{chord.romanNumeral}</Text>
            <Text style={[styles.chordSymbol, { color: colors.text }]}>{chord.symbol}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 20,
    marginBottom: 10,
    paddingBottom: 6,
    borderBottomWidth: 1,
  },
  noteRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  noteChip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 4, borderWidth: 1 },
  noteChipText: { fontSize: 14, fontWeight: '600', fontFamily: MONO_FONT },
  chordList: { gap: 8 },
  chordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderLeftWidth: 3,
  },
  romanNumeral: { fontSize: 14, fontWeight: '600', fontFamily: MONO_FONT, width: 44 },
  chordSymbol: { fontSize: 17, fontWeight: '700', fontFamily: MONO_FONT },
});
