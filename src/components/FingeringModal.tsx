import React, { useEffect, useMemo, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Instrument } from '../theory/instruments';
import { Key, PitchClass, noteNameInKey } from '../theory/notes';
import { Chord } from '../theory/chords';
import { findChordVoicings, findNoteFingering, noteFingeringToVoicing, FrettedNote } from '../theory/voicing';
import { FretboardDiagram, Handedness } from './FretboardDiagram';
import { HandednessToggle } from './HandednessToggle';

export type Selection = { type: 'note'; pitchClass: PitchClass } | { type: 'chord'; chord: Chord } | null;

interface FingeringModalProps {
  selection: Selection;
  instrument: Instrument;
  handedness: Handedness;
  musicKey: Key;
  onChangeHandedness: (handedness: Handedness) => void;
  onClose: () => void;
}

export function FingeringModal({ selection, instrument, handedness, musicKey, onChangeHandedness, onClose }: FingeringModalProps) {
  const [altIndex, setAltIndex] = useState(0);

  useEffect(() => {
    setAltIndex(0);
  }, [selection, instrument.id]);

  const resolved = useMemo(() => {
    if (!selection) return null;
    if (selection.type === 'note') {
      const fingering = findNoteFingering(instrument, selection.pitchClass);
      return {
        label: noteNameInKey(selection.pitchClass, musicKey),
        rootPitchClass: selection.pitchClass,
        chordPitchClasses: undefined as PitchClass[] | undefined,
        voicings: [noteFingeringToVoicing(instrument, fingering)],
      };
    }
    const voicings = findChordVoicings(instrument, selection.chord.pitchClasses, selection.chord.root).map((v) => v.frets);
    return {
      label: selection.chord.symbol,
      rootPitchClass: selection.chord.root,
      chordPitchClasses: selection.chord.pitchClasses,
      voicings,
    };
  }, [selection, instrument, musicKey]);

  if (!selection || !resolved) return null;

  const voicing: FrettedNote[] = resolved.voicings[Math.min(altIndex, resolved.voicings.length - 1)];
  const hasAlternates = resolved.voicings.length > 1;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>{resolved.label}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          <FretboardDiagram
            instrument={instrument}
            voicing={voicing}
            rootPitchClass={resolved.rootPitchClass}
            chordPitchClasses={resolved.chordPitchClasses}
            handedness={handedness}
          />

          {hasAlternates && (
            <View style={styles.altRow}>
              {resolved.voicings.map((_, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.altDot, i === altIndex && styles.altDotSelected]}
                  onPress={() => setAltIndex(i)}
                >
                  <Text style={[styles.altDotText, i === altIndex && styles.altDotTextSelected]}>{i + 1}</Text>
                </TouchableOpacity>
              ))}
              <Text style={styles.altLabel}>alternate voicings</Text>
            </View>
          )}

          <HandednessToggle value={handedness} onChange={onChangeHandedness} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', width: '100%', maxWidth: 340 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#1a202c' },
  closeButton: { padding: 6 },
  closeText: { fontSize: 18, color: '#666' },
  altRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4, marginBottom: 16 },
  altDot: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center' },
  altDotSelected: { backgroundColor: '#2b6cb0' },
  altDotText: { fontSize: 12, fontWeight: '600', color: '#333' },
  altDotTextSelected: { color: '#fff' },
  altLabel: { fontSize: 12, color: '#888', marginLeft: 6 },
});
