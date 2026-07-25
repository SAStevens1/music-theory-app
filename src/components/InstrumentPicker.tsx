import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Instrument, INSTRUMENT_LIST } from '../theory/instruments';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

interface InstrumentPickerProps {
  value: Instrument;
  onChange: (instrument: Instrument) => void;
}

export function InstrumentPicker({ value, onChange }: InstrumentPickerProps) {
  const { colors } = useTheme();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {INSTRUMENT_LIST.map((instrument) => {
        const selected = instrument.id === value.id;
        return (
          <TouchableOpacity
            key={instrument.id}
            style={[
              styles.button,
              { backgroundColor: selected ? colors.primary : colors.surfaceAlt, borderColor: selected ? colors.primary : colors.border },
            ]}
            onPress={() => onChange(instrument)}
          >
            <Text style={[styles.text, { color: selected ? colors.onPrimary : colors.text }]}>
              {instrument.name.toUpperCase()}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingHorizontal: 4 },
  button: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 4, borderWidth: 1 },
  text: { fontSize: 12, fontWeight: '600', fontFamily: MONO_FONT, letterSpacing: 0.5 },
});
