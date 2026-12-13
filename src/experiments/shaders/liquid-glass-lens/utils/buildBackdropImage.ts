import { Skia, type SkImage } from '@shopify/react-native-skia';
import { Platform } from 'react-native';

function parseColor(hex: string) {
  return Skia.Color(hex);
}

function makeRasterSurface(width: number, height: number) {
  // En web, MakeOffscreen (WebGL) puede lanzar o devolver texturas incompatibles con ImageShader hijo.
  if (Platform.OS === 'web') {
    return Skia.Surface.Make(width, height);
  }
  try {
    return Skia.Surface.MakeOffscreen(width, height) ?? Skia.Surface.Make(width, height);
  } catch {
    return Skia.Surface.Make(width, height);
  }
}

export function buildBackdropImage(width: number, height: number): SkImage | null {
  if (width <= 0 || height <= 0) {
    return null;
  }

  const iw = Math.ceil(width);
  const ih = Math.ceil(height);

  let surface;
  try {
    surface = makeRasterSurface(iw, ih);
  } catch (error) {
    if (__DEV__) {
      console.error('[liquid-glass-lens] Surface creation failed', error);
    }
    return null;
  }

  if (!surface) {
    if (__DEV__) {
      console.error('[liquid-glass-lens] Could not create raster surface');
    }
    return null;
  }

  const canvas = surface.getCanvas();
  const w = width;
  const h = height;

  const bgPaint = Skia.Paint();
  bgPaint.setShader(
    Skia.Shader.MakeLinearGradient(
      { x: 0, y: 0 },
      { x: w, y: h },
      [parseColor('#0a0e1c'), parseColor('#121a2e'), parseColor('#1a1028')],
      null,
      0,
    ),
  );
  canvas.drawRect(Skia.XYWHRect(0, 0, w, h), bgPaint);

  const bandPaint = Skia.Paint();
  bandPaint.setColor(parseColor('#2e4a8a'));
  bandPaint.setAlphaf(0.35);
  canvas.drawCircle(w * 0.22, h * 0.28, w * 0.18, bandPaint);

  bandPaint.setColor(parseColor('#3a8a7a'));
  bandPaint.setAlphaf(0.3);
  canvas.drawCircle(w * 0.78, h * 0.35, w * 0.22, bandPaint);

  bandPaint.setColor(parseColor('#8a5a2e'));
  bandPaint.setAlphaf(0.28);
  canvas.drawCircle(w * 0.55, h * 0.72, w * 0.2, bandPaint);

  const linePaint = Skia.Paint();
  linePaint.setStyle(1);
  linePaint.setStrokeWidth(2);
  linePaint.setColor(parseColor('#c9d4ff'));
  linePaint.setAlphaf(0.45);

  const curve = Skia.Path.MakeFromSVGString(
    `M ${w * 0.05} ${h * 0.55} Q ${w * 0.35} ${h * 0.15} ${w * 0.95} ${h * 0.45}`,
  );
  if (curve) {
    canvas.drawPath(curve, linePaint);
  }

  linePaint.setColor(parseColor('#ffb88a'));
  linePaint.setAlphaf(0.4);
  const curve2 = Skia.Path.MakeFromSVGString(
    `M ${w * 0.1} ${h * 0.85} Q ${w * 0.5} ${h * 0.65} ${w * 0.9} ${h * 0.9}`,
  );
  if (curve2) {
    canvas.drawPath(curve2, linePaint);
  }

  const ringPaint = Skia.Paint();
  ringPaint.setStyle(1);
  ringPaint.setStrokeWidth(3);
  ringPaint.setColor(parseColor('#e8c56b'));
  ringPaint.setAlphaf(0.35);
  canvas.drawCircle(w * 0.5, h * 0.5, Math.min(w, h) * 0.32, ringPaint);

  const highlightPaint = Skia.Paint();
  highlightPaint.setColor(parseColor('#ffffff'));
  highlightPaint.setAlphaf(0.85);
  canvas.drawCircle(w * 0.68, h * 0.22, 4, highlightPaint);
  canvas.drawCircle(w * 0.32, h * 0.68, 5, highlightPaint);
  canvas.drawCircle(w * 0.82, h * 0.78, 3, highlightPaint);

  const gridPaint = Skia.Paint();
  gridPaint.setStyle(1);
  gridPaint.setStrokeWidth(1);
  gridPaint.setColor(parseColor('#6a7ab0'));
  gridPaint.setAlphaf(0.2);
  for (let i = 1; i < 6; i += 1) {
    const x = (w / 6) * i;
    canvas.drawLine(x, 0, x, h, gridPaint);
  }
  for (let j = 1; j < 6; j += 1) {
    const y = (h / 6) * j;
    canvas.drawLine(0, y, w, y, gridPaint);
  }

  surface.flush();
  const snapshot = surface.makeImageSnapshot();
  return snapshot.makeNonTextureImage() ?? snapshot;
}