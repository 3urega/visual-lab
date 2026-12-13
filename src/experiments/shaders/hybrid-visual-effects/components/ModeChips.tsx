import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { RenderMode } from '../types';

const MODES: { id: RenderMode; label: string }[] = [
  { id: 'procedural', label: 'Procedural' },
  { id: 'textured', label: 'Textured' },
  { id: 'hybrid', label: 'Hybrid' },
];

type Props = {
  active: RenderMode;
  onSelect: (mode: RenderMode) => void;
};

export function ModeChips({ active, onSelect }: Props) {
  return (
    <View style={styles.row} pointerEvents="box-none">
      {MODES.map((m) => {
        const isOn = m.id === active;
        return (
          <Pressable
            key={m.id}
            onPress={() => onSelect(m.id)}
            style={[styles.chip, isOn && styles.chipActive]}
          >
            <Text style={[styles.text, isOn && styles.textActive]}>{m.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    position: 'absolute',
    top: 56,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 8,
    zIndex: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    backgroundColor: 'rgba(6, 8, 15, 0.65)',
  },
  chipActive: {
    borderColor: '#7aa8ff',
    backgroundColor: 'rgba(122, 168, 255, 0.18)',
  },
  text: {
    color: '#8a93a8',
    fontSize: 12,
    fontWeight: '500',
  },
  textActive: {
    color: '#e8ecf4',
  },
});