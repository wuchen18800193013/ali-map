import {
  useCallback
} from 'react';

import useModelProps from './_use-model-props';
import useModelState from './_use-model-state';
import useGet100pxScale from './use-get-100px-scale';
import useDispatchSetImageDataForScreenshot from './use-dispatch-set-image-data-for-screenshot';
import useDispatchSetMaskOverlayVisible from './use-dispatch-set-mask-overlay-visible';

export default function useHandleScreenshotConfirm(): (imageData: string, deviceRatio: number) => void {
  const {
    onScreenshot
  } = useModelProps();
  const get100pxScale = useGet100pxScale();
  const {
    mapInstance
  } = useModelState();
  const dispatchSetImageDataForScreenshot = useDispatchSetImageDataForScreenshot();
  const dispatchSetMaskOverlayVisible = useDispatchSetMaskOverlayVisible();
  
  return useCallback((imageData: string, deviceRatio: number) => {
    dispatchSetImageDataForScreenshot('');
    
    const result = onScreenshot?.({
      imageData,
      northArrow: mapInstance?.getRotation() || 0,
      scale: get100pxScale(deviceRatio)
    });
    
    if (result?.then) {
      dispatchSetMaskOverlayVisible(true);
      
      result.finally(() => dispatchSetMaskOverlayVisible(false));
    }
  }, [dispatchSetImageDataForScreenshot, dispatchSetMaskOverlayVisible, get100pxScale, mapInstance, onScreenshot]);
}
