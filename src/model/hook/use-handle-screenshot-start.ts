import {
  useCallback
} from 'react';

import useDomMapContainer from './use-dom-map-container';
import useModelState from './_use-model-state';
import useDispatchSetImageDataForScreenshot from './use-dispatch-set-image-data-for-screenshot';

export default function useHandleScreenshotStart(): () => void {
  const {
    mapInstance
  } = useModelState();
  const domMapContainer = useDomMapContainer();
  const dispatchSetImageDataForScreenshot = useDispatchSetImageDataForScreenshot();
  
  return useCallback(() => {
    const mapCanvas = domMapContainer?.querySelector<HTMLCanvasElement>('.amap-layer');
    
    if (!mapCanvas || !mapInstance) {
      return;
    }
    
    dispatchSetImageDataForScreenshot(mapCanvas.toDataURL('png'));
  }, [domMapContainer, mapInstance, dispatchSetImageDataForScreenshot]);
}
