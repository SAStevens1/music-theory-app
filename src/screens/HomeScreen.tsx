import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Key, PitchClass } from '../theory/notes';
import { Instrument, INSTRUMENTS } from '../theory/instruments';
import { Chord } from '../theory/chords';
import { KeyPicker } from '../components/KeyPicker';
import { InstrumentPicker } from '../components/InstrumentPicker';
import { HandednessToggle } from '../components/HandednessToggle';
import { ScaleChordList } from '../components/ScaleChordList';
import { FingeringModal, Selection } from '../components/FingeringModal';
import { Handedness } from '../components/FretboardDiagram';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

export function HomeScreen() {
  const [musicKey, setMusicKey] = useState<Key>({ tonic: 0, mode: 'major' });
  const [instrument, setInstrument] = useState<Instrument>(INSTRUMENTS.guitar6);
  const [handedness, setHandedness] = useState<Handedness>('right');
  const [selection, setSelection] = useState<Selection>(null);
  const { colors, scheme } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.appTitle}>
          <Text style={{ color: colors.mutedText }}>PROTOTYPE: CHORD </Text>
          <Text style={{ color: colors.primary }}>MK1</Text>
        </Text>

        <Text style={[styles.sectionTitle, { color: colors.mutedText, borderBottomColor: colors.border }]}>Key</Text>
        <KeyPicker value={musicKey} onChange={setMusicKey} />

        <Text style={[styles.sectionTitle, { color: colors.mutedText, borderBottomColor: colors.border }]}>Instrument</Text>
        <InstrumentPicker value={instrument} onChange={setInstrument} />

        <Text style={[styles.sectionTitle, { color: colors.mutedText, borderBottomColor: colors.border }]}>Handedness</Text>
        <HandednessToggle value={handedness} onChange={setHandedness} />

        <ScaleChordList
          musicKey={musicKey}
          onSelectNote={(pitchClass: PitchClass) => setSelection({ type: 'note', pitchClass })}
          onSelectChord={(chord: Chord) => setSelection({ type: 'chord', chord })}
        />
      </ScrollView>

      <FingeringModal
        selection={selection}
        instrument={instrument}
        handedness={handedness}
        musicKey={musicKey}
        onChangeHandedness={setHandedness}
        onClose={() => setSelection(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { padding: 20, paddingBottom: 60 },
  appTitle: {
    fontSize: 20,
    fontWeight: '800',
    fontFamily: MONO_FONT,
    letterSpacing: 1.5,
    marginBottom: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: MONO_FONT,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 4,
    paddingBottom: 6,
    borderBottomWidth: 1,
  },
});
