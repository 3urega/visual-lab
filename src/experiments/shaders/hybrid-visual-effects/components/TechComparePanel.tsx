import { StyleSheet, Text, View } from 'react-native';

import type { RenderMode } from '../types';

type Props = {
  mode: RenderMode;
};

const MODE_INFO: Record<
  RenderMode,
  { technique: string; layers: string; resources: string }
> = {
  procedural: {
    technique: 'SkSL RuntimeEffect — 100 % procedural (FBM, warp, partículas)',
    layers: '1 pass shader · interior FBM + rim + halo + sparks',
    resources: 'Sin texturas PNG',
  },
  textured: {
    technique: 'SkSL + 2× ImageShader (nebula NASA + filamentos)',
    layers: '1 pass · muestreo UV animado + grading + máscara esférica',
    resources: 'nebula_color.png, filament_noise.png',
  },
  hybrid: {
    technique: 'Texturas con warp procedural + FBM energético',
    layers: '6 capas lógicas en 1 pass (base, deformación, energía, luz, partículas, acabado)',
    resources: '2 PNG + simplex FBM en shader',
  },
};

export function TechComparePanel({ mode }: Props) {
  const info = MODE_INFO[mode];
  return (
    <View style={styles.root} pointerEvents="none">
      <Text style={styles.title}>Modo: {mode}</Text>
      <Text style={styles.line}>{info.technique}</Text>
      <Text style={styles.line}>{info.layers}</Text>
      <Text style={styles.line}>Recursos: {info.resources}</Text>
      <Text style={styles.hint}>FPS: HUD superior (intervalo JS, no render Skia)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 12,
    bottom: 72,
    maxWidth: 280,
    padding: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(6, 8, 15, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    gap: 4,
  },
  title: {
    color: '#b8c0d4',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  line: {
    color: '#8a93a8',
    fontSize: 10,
    lineHeight: 14,
  },
  hint: {
    color: '#6a7388',
    fontSize: 9,
    marginTop: 4,
    fontStyle: 'italic',
  },
});