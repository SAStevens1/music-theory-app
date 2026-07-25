import React, { useEffect, useMemo, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Instrument } from '../theory/instruments';
import { Key, PitchClass, noteNameInKey } from '../theory/notes';
import { Chord } from '../theory/chords';
import { findChordVoicings, findNoteFingering, noteFingeringToVoicing, FrettedNote } from '../theory/voicing';
import { FretboardDiagram, Handedness } from './FretboardDiagram';
import { HandednessToggle } from './HandednessToggle';
import { CornerBrackets } from './CornerBrackets';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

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
  const { colors } = useTheme();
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
      <View style={[styles.backdrop, { backgroundColor: colors.backdrop }]}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <CornerBrackets color={colors.primary} />
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>{resolved.label}</Text>
            <TouchableOpacity onPress={onClose} style={[styles.closeButton, { borderColor: colors.border }]}>
              <Text style={[styles.closeText, { color: colors.mutedText }]}>✕</Text>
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
                  style={[styles.altDot, { backgroundColor: i === altIndex ? colors.primary : colors.surfaceAlt }]}
                  onPress={() => setAltIndex(i)}
                >
                  <Text style={[styles.altDotText, { color: i === altIndex ? colors.onPrimary : colors.text }]}>{i + 1}</Text>
                </TouchableOpacity>
              ))}
              <Text style={[styles.altLabel, { color: colors.mutedText }]}>alternate voicings</Text>
            </View>
          )}

          <HandednessToggle value={handedness} onChange={onChangeHandedness} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    position: 'relative',
    borderRadius: 4,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: 8 },
  title: { fontSize: 20, fontWeight: '700', fontFamily: MONO_FONT, letterSpacing: 1, textTransform: 'uppercase' },
  closeButton: { padding: 6, borderWidth: 1, borderRadius: 4 },
  closeText: { fontSize: 16, fontFamily: MONO_FONT },
  altRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4, marginBottom: 16 },
  altDot: { width: 26, height: 26, borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  altDotText: { fontSize: 12, fontWeight: '600', fontFamily: MONO_FONT },
  altLabel: { fontSize: 11, marginLeft: 6, fontFamily: MONO_FONT, textTransform: 'uppercase', letterSpacing: 0.5 },
});
