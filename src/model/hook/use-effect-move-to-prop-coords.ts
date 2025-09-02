import {
  useEffect
} from 'react';

import useModelState from './_use-model-state';
import useModelProps from './_use-model-props';

export default function useEffectMoveToPropCoords(): void {
  const {
    coords
  } = useModelProps();
  const {
    mapInstance
  } = useModelState();
  
  useEffect(() => {
    if (!mapInstance || !coords) {
      return;
    }
    
    setTimeout(() => {
      mapInstance.setCenter(coords);
      mapInstance.setZoom(16);
    }, 250);
  }, [mapInstance, coords]);
}
