import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Key, PitchClass, noteNameInKey } from '../theory/notes';
import { getScale } from '../theory/scales';
import { Chord, getDiatonicChords } from '../theory/chords';

interface ScaleChordListProps {
  musicKey: Key;
  onSelectNote: (pitchClass: PitchClass) => void;
  onSelectChord: (chord: Chord) => void;
}

export function ScaleChordList({ musicKey, onSelectNote, onSelectChord }: ScaleChordListProps) {
  const scale = getScale(musicKey);
  const chords = getDiatonicChords(musicKey);

  return (
    <View>
      <Text style={styles.sectionTitle}>Scale</Text>
      <View style={styles.noteRow}>
        {scale.map((pitchClass, i) => (
          <TouchableOpacity key={i} style={styles.noteChip} onPress={() => onSelectNote(pitchClass)}>
            <Text style={styles.noteChipText}>{noteNameInKey(pitchClass, musicKey)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Chord Progression</Text>
      <View style={styles.chordList}>
        {chords.map((chord, i) => (
          <TouchableOpacity key={i} style={styles.chordRow} onPress={() => onSelectChord(chord)}>
            <Text style={styles.romanNumeral}>{chord.romanNumeral}</Text>
            <Text style={styles.chordSymbol}>{chord.symbol}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#222', marginTop: 20, marginBottom: 10 },
  noteRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  noteChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#e2e8f0',
  },
  noteChipText: { fontSize: 14, fontWeight: '600', color: '#2d3748' },
  chordList: { gap: 8 },
  chordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#f7fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  romanNumeral: { fontSize: 15, fontWeight: '600', color: '#4a5568', width: 40 },
  chordSymbol: { fontSize: 17, fontWeight: '700', color: '#1a202c' },
});
