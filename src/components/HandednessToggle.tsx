import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Handedness } from './FretboardDiagram';

interface HandednessToggleProps {
  value: Handedness;
  onChange: (handedness: Handedness) => void;
}

export function HandednessToggle({ value, onChange }: HandednessToggleProps) {
  return (
    <View style={styles.row}>
      {(['right', 'left'] as Handedness[]).map((handedness) => {
        const selected = handedness === value;
        return (
          <TouchableOpacity
            key={handedness}
            style={[styles.button, selected && styles.buttonSelected]}
            onPress={() => onChange(handedness)}
          >
            <Text style={[styles.text, selected && styles.textSelected]}>
              {handedness === 'right' ? 'Right-handed' : 'Left-handed'}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  button: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 16, backgroundColor: '#eee' },
  buttonSelected: { backgroundColor: '#2b6cb0' },
  text: { fontSize: 13, fontWeight: '600', color: '#333' },
  textSelected: { color: '#fff' },
});
