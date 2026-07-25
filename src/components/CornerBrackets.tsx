import React from 'react';
import { View, StyleSheet } from 'react-native';

interface CornerBracketsProps {
  color: string;
  size?: number;
  thickness?: number;
  inset?: number;
}

/** Decorative HUD-style targeting corners, absolutely positioned over a relatively-positioned parent. */
export function CornerBrackets({ color, size = 14, thickness = 2, inset = 6 }: CornerBracketsProps) {
  const base = { position: 'absolute' as const, width: size, height: size, borderColor: color };
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[base, { top: inset, left: inset, borderTopWidth: thickness, borderLeftWidth: thickness }]} />
      <View style={[base, { top: inset, right: inset, borderTopWidth: thickness, borderRightWidth: thickness }]} />
      <View style={[base, { bottom: inset, left: inset, borderBottomWidth: thickness, borderLeftWidth: thickness }]} />
      <View style={[base, { bottom: inset, right: inset, borderBottomWidth: thickness, borderRightWidth: thickness }]} />
    </View>
  );
}
