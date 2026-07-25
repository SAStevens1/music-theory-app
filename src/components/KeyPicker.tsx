import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Key, Mode, SHARP_NAMES } from '../theory/notes';

interface KeyPickerProps {
  value: Key;
  onChange: (key: Key) => void;
}

export function KeyPicker({ value, onChange }: KeyPickerProps) {
  return (
    <View>
      <View style={styles.grid}>
        {SHARP_NAMES.map((name, tonic) => {
          const selected = tonic === value.tonic;
          return (
            <TouchableOpacity
              key={name}
              style={[styles.tonicButton, selected && styles.tonicButtonSelected]}
              onPress={() => onChange({ ...value, tonic })}
            >
              <Text style={[styles.tonicText, selected && styles.tonicTextSelected]}>{name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.modeRow}>
        {(['major', 'minor'] as Mode[]).map((mode) => {
          const selected = mode === value.mode;
          return (
            <TouchableOpacity
              key={mode}
              style={[styles.modeButton, selected && styles.modeButtonSelected]}
              onPress={() => onChange({ ...value, mode })}
            >
              <Text style={[styles.modeText, selected && styles.modeTextSelected]}>
                {mode === 'major' ? 'Major' : 'Minor'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 12 },
  tonicButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tonicButtonSelected: { backgroundColor: '#2b6cb0' },
  tonicText: { fontSize: 14, fontWeight: '600', color: '#333' },
  tonicTextSelected: { color: '#fff' },
  modeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  modeButton: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 16, backgroundColor: '#eee' },
  modeButtonSelected: { backgroundColor: '#2b6cb0' },
  modeText: { fontSize: 14, fontWeight: '600', color: '#333' },
  modeTextSelected: { color: '#fff' },
});
