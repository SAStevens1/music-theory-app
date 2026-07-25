import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Key, Mode, SHARP_NAMES } from '../theory/notes';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

interface KeyPickerProps {
  value: Key;
  onChange: (key: Key) => void;
}

export function KeyPicker({ value, onChange }: KeyPickerProps) {
  const { colors } = useTheme();

  return (
    <View>
      <View style={styles.grid}>
        {SHARP_NAMES.map((name, tonic) => {
          const selected = tonic === value.tonic;
          return (
            <TouchableOpacity
              key={name}
              style={[
                styles.tonicButton,
                { backgroundColor: selected ? colors.primary : colors.surfaceAlt, borderColor: selected ? colors.primary : colors.border },
              ]}
              onPress={() => onChange({ ...value, tonic })}
            >
              <Text style={[styles.tonicText, { color: selected ? colors.onPrimary : colors.text }]}>{name}</Text>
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
              style={[
                styles.modeButton,
                { backgroundColor: selected ? colors.primary : colors.surfaceAlt, borderColor: selected ? colors.primary : colors.border },
              ]}
              onPress={() => onChange({ ...value, mode })}
            >
              <Text style={[styles.modeText, { color: selected ? colors.onPrimary : colors.text }]}>
                {mode === 'major' ? 'MAJOR' : 'MINOR'}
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
  tonicButton: { width: 44, height: 44, borderRadius: 4, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  tonicText: { fontSize: 14, fontWeight: '600', fontFamily: MONO_FONT },
  modeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  modeButton: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 4, borderWidth: 1 },
  modeText: { fontSize: 13, fontWeight: '600', fontFamily: MONO_FONT, letterSpacing: 1 },
});
