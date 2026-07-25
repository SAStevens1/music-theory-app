import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Instrument, INSTRUMENT_LIST } from '../theory/instruments';

interface InstrumentPickerProps {
  value: Instrument;
  onChange: (instrument: Instrument) => void;
}

export function InstrumentPicker({ value, onChange }: InstrumentPickerProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {INSTRUMENT_LIST.map((instrument) => {
        const selected = instrument.id === value.id;
        return (
          <TouchableOpacity
            key={instrument.id}
            style={[styles.button, selected && styles.buttonSelected]}
            onPress={() => onChange(instrument)}
          >
            <Text style={[styles.text, selected && styles.textSelected]}>{instrument.name}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingHorizontal: 4 },
  button: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#eee' },
  buttonSelected: { backgroundColor: '#2b6cb0' },
  text: { fontSize: 13, fontWeight: '600', color: '#333' },
  textSelected: { color: '#fff' },
});
