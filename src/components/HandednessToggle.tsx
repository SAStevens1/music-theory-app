import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Handedness } from './FretboardDiagram';
import { useTheme } from '../ThemeContext';
import { MONO_FONT } from '../theme';

interface HandednessToggleProps {
  value: Handedness;
  onChange: (handedness: Handedness) => void;
}

export function HandednessToggle({ value, onChange }: HandednessToggleProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      {(['right', 'left'] as Handedness[]).map((handedness) => {
        const selected = handedness === value;
        return (
          <TouchableOpacity
            key={handedness}
            style={[
              styles.button,
              { backgroundColor: selected ? colors.primary : colors.surfaceAlt, borderColor: selected ? colors.primary : colors.border },
            ]}
            onPress={() => onChange(handedness)}
          >
            <Text style={[styles.text, { color: selected ? colors.onPrimary : colors.text }]}>
              {handedness === 'right' ? 'RIGHT-HANDED' : 'LEFT-HANDED'}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  button: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 4, borderWidth: 1 },
  text: { fontSize: 12, fontWeight: '600', fontFamily: MONO_FONT, letterSpacing: 0.5 },
});
