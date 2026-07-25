import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, StyleSheet, StatusBar } from 'react-native';
import { Key, PitchClass } from '../theory/notes';
import { Instrument, INSTRUMENTS } from '../theory/instruments';
import { Chord } from '../theory/chords';
import { KeyPicker } from '../components/KeyPicker';
import { InstrumentPicker } from '../components/InstrumentPicker';
import { HandednessToggle } from '../components/HandednessToggle';
import { ScaleChordList } from '../components/ScaleChordList';
import { FingeringModal, Selection } from '../components/FingeringModal';
import { Handedness } from '../components/FretboardDiagram';

export function HomeScreen() {
  const [musicKey, setMusicKey] = useState<Key>({ tonic: 0, mode: 'major' });
  const [instrument, setInstrument] = useState<Instrument>(INSTRUMENTS.guitar6);
  const [handedness, setHandedness] = useState<Handedness>('right');
  const [selection, setSelection] = useState<Selection>(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.appTitle}>Music Theory Explorer</Text>

        <Text style={styles.sectionTitle}>Key</Text>
        <KeyPicker value={musicKey} onChange={setMusicKey} />

        <Text style={styles.sectionTitle}>Instrument</Text>
        <InstrumentPicker value={instrument} onChange={setInstrument} />

        <Text style={styles.sectionTitle}>Handedness</Text>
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
  safeArea: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, paddingBottom: 60 },
  appTitle: { fontSize: 24, fontWeight: '800', color: '#1a202c', marginBottom: 20, textAlign: 'center' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#718096', textTransform: 'uppercase', marginBottom: 8, marginTop: 4 },
});
