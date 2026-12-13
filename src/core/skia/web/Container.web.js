/**
 * Parche web Visual Lab: en worklets, el `Skia` capturado pierde el cierre de CanvasKit.
 * Usar `globalThis.SkiaWorkletApi` (instalado en bootstrapSkiaWeb).
 */
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e
    ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 })
    : (e[r] = t),
    e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, 'string');
  return 'symbol' == typeof i ? i : i + '';
}
function _toPrimitive(t, r) {
  if ('object' != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || 'default');
    if ('object' != typeof i) return i;
    throw new TypeError('@@toPrimitive must return a primitive value.');
  }
  return ('string' === r ? String : Number)(t);
}
import Rea from '@shopify/react-native-skia/lib/module/external/reanimated/ReanimatedProxy';
import { HAS_REANIMATED_3 } from '@shopify/react-native-skia/lib/module/external/reanimated/renderHelpers';
import { Recorder, disposeRecording } from '@shopify/react-native-skia/lib/module/sksg/Recorder/Recorder';
import { visit } from '@shopify/react-native-skia/lib/module/sksg/Recorder/Visitor';
import { replay } from '@shopify/react-native-skia/lib/module/sksg/Recorder/Player';
import { createDrawingContext } from '@shopify/react-native-skia/lib/module/sksg/Recorder/DrawingContext';
import {
  Container,
  StaticContainer,
} from '@shopify/react-native-skia/lib/module/sksg/StaticContainer';
import '@shopify/react-native-skia/lib/module/skia/NativeSetup';
import '@shopify/react-native-skia/lib/module/views/api';

const { SkiaViewApi } = globalThis;

function resolveSkiaApi(Skia) {
  'worklet';
  if (typeof globalThis !== 'undefined' && globalThis.SkiaWorkletApi != null) {
    return globalThis.SkiaWorkletApi;
  }
  return Skia;
}

const drawOnscreen = (Skia, nativeId, recording) => {
  'worklet';

  var _recording$lastPictur;
  const skia = resolveSkiaApi(Skia);
  const rec = skia.PictureRecorder();
  const canvas = rec.beginRecording();

  const ctx = createDrawingContext(skia, recording.paintPool, canvas);
  let picture;
  try {
    replay(ctx, recording.commands);
    picture = rec.finishRecordingAsPicture();
  } finally {
    ctx.dispose();
    rec.dispose();
  }
  SkiaViewApi.setJsiProperty(nativeId, 'picture', picture);
  (_recording$lastPictur = recording.lastPicture) === null ||
  _recording$lastPictur === void 0
    ? void 0
    : _recording$lastPictur.dispose();
  recording.lastPicture = picture;
};

class ReanimatedContainer extends Container {
  constructor(Skia, nativeId) {
    super(Skia);
    this.nativeId = nativeId;
    _defineProperty(this, 'mapperId', null);
  }
  unmount() {
    super.unmount();
    if (this.mapperId !== null) {
      Rea.stopMapper(this.mapperId);
      this.mapperId = null;
    }
    const { recording } = this;
    if (recording) {
      this.recording = null;
      Rea.runOnUI(() => {
        'worklet';
        disposeRecording(recording);
      })();
    }
  }
  redraw() {
    if (this.mapperId !== null) {
      Rea.stopMapper(this.mapperId);
      this.mapperId = null;
    }
    if (this.unmounted) {
      return;
    }
    const previousRecording = this.recording;
    const recorder = new Recorder();
    visit(recorder, this.root);
    const record = recorder.getRecording();
    const { animationValues } = record;
    this.recording = {
      commands: record.commands,
      paintPool: record.paintPool,
    };
    const { nativeId, Skia, recording } = this;
    if (animationValues.size > 0) {
      this.mapperId = Rea.startMapper(() => {
        'worklet';
        drawOnscreen(Skia, nativeId, recording);
      }, Array.from(animationValues));
    }
    Rea.runOnUI(() => {
      'worklet';
      if (previousRecording) {
        disposeRecording(previousRecording);
      }
      drawOnscreen(Skia, nativeId, recording);
    })();
  }
}

export const createContainer = (Skia, nativeId) => {
  if (HAS_REANIMATED_3 && nativeId !== -1) {
    return new ReanimatedContainer(Skia, nativeId);
  }
  return new StaticContainer(Skia, nativeId);
};