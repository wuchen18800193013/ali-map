import {
  useEffect
} from 'react';

import {
  TCoords
} from '../types';

import useModelProps from './_use-model-props';
import useModelState from './_use-model-state';
import useDispatchSetMapContextMenu from './use-dispatch-set-map-context-menu';
import useHandleScreenshotStart from './use-handle-screenshot-start';
import useHandleMark from './use-handle-mark';

export default function useEffectSetupContextMenu(): void {
  const {
    markLabel,
    screenshotLabel,
    onMark,
    onScreenshot
  } = useModelProps();
  const {
    mapApi,
    mapInstance
  } = useModelState();
  const dispatchSetMapContextMenu = useDispatchSetMapContextMenu();
  const handleMark = useHandleMark();
  const handleScreenshotStart = useHandleScreenshotStart();
  
  useEffect(() => {
    if (!mapInstance || !mapApi || (!onMark && !onScreenshot)) {
      return;
    }
    
    const contextMenu = new mapApi.ContextMenu();
    let contextMenuCoords: TCoords | undefined;
    
    dispatchSetMapContextMenu(contextMenu);
    
    if (onMark) {
      contextMenu.addItem(markLabel || '标记', () => {
        if (contextMenuCoords) {
          handleMark(contextMenuCoords);
        }
        
        contextMenu.close();
      }, 1);
    }
    
    if (onScreenshot) {
      contextMenu.addItem(screenshotLabel || '截图', () => {
        handleScreenshotStart();
        contextMenu.close();
      }, 2);
    }
    
    mapInstance.on('rightclick', e => {
      contextMenu.open(mapInstance, e.lnglat);
      contextMenuCoords = e.coords || [e.lnglat.lng, e.lnglat.lat];
    });
    
    return () => {
      dispatchSetMapContextMenu(null);
      
      try {
        contextMenu.destroy();
      } catch (_err) {
        // 可能报错...
      }
    };
  }, [mapApi, mapInstance, dispatchSetMapContextMenu, handleMark, handleScreenshotStart, onMark, onScreenshot, markLabel, screenshotLabel]);
}
