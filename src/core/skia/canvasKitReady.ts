import { useEffect, useState } from 'react';

import { isCanvasKitPictureRecorderReady } from './webBootstrap';

export function useCanvasKitReady(): boolean {
  const [ready, setReady] = useState(() => isCanvasKitPictureRecorderReady());

  useEffect(() => {
    if (ready) {
      return;
    }
    let cancelled = false;
    let attempts = 0;
    const attempt = () => {
      if (cancelled || attempts > 120) {
        return;
      }
      attempts += 1;
      if (isCanvasKitPictureRecorderReady()) {
        setReady(true);
        return;
      }
      requestAnimationFrame(attempt);
    };
    attempt();
    return () => {
      cancelled = true;
    };
  }, [ready]);

  return ready;
}