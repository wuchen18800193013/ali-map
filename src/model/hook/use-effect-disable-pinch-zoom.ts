import {
  useEffect
} from 'react';

import {
  bindEventToDocument
} from '@kcuf/mere-dom';

import useImageDataForScreenshot from './use-image-data-for-screenshot';

export default function useEffectDisablePinchZoom(): void {
  const inScreenshot = !!useImageDataForScreenshot();
  
  useEffect(() => {
    if (!inScreenshot) {
      return;
    }
    
    return bindEventToDocument('wheel', e => {
      e.preventDefault();
    }, {
      capture: true,
      passive: false // 否则 Chrome 会 console.error 出一堆恶心的提示「[Intervention] Unable to preventDefault inside passive event listener due to target being treated as passive.」
    });
  }, [inScreenshot]);
}
