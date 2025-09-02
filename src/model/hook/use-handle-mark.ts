import {
  useCallback
} from 'react';

import {
  TCoords
} from '../types';

import useModelProps from './_use-model-props';
import useDispatchSetMarker from './use-dispatch-set-marker';
import useDispatchSetMaskOverlayVisible from './use-dispatch-set-mask-overlay-visible';
import useApiGetAddress from './use-api-get-address';

export default function useHandleMark(): (coords: TCoords) => void {
  const {
    onMark
  } = useModelProps();
  const apiGetAddress = useApiGetAddress();
  const dispatchSetMarker = useDispatchSetMarker();
  const dispatchSetMaskOverlayVisible = useDispatchSetMaskOverlayVisible();
  
  return useCallback((coords: TCoords): void => {
    dispatchSetMarker({
      address: '',
      coords
    });
    
    if (!onMark) {
      return;
    }
    
    dispatchSetMaskOverlayVisible(true);
    
    apiGetAddress(coords).then(address => {
      dispatchSetMarker({
        address,
        coords
      });
      
      onMark(coords, address);
    }).finally(() => dispatchSetMaskOverlayVisible(false));
  }, [dispatchSetMarker, onMark, dispatchSetMaskOverlayVisible, apiGetAddress]);
}
