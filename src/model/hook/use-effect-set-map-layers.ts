import {
  useEffect
} from 'react';

import useModelState from './_use-model-state';
import useView from './use-view';

export default function useEffectSetMapLayers(): void {
  const {
    mapInstance,
    mapLayers,
    roadNetVisible
  } = useModelState();
  const view = useView();
  
  useEffect(() => {
    if (!mapInstance || !mapLayers) {
      return;
    }
    
    const [layerNormal, layerSatellite, layerRoadNet] = mapLayers;
    
    mapInstance.remove([
      layerNormal,
      layerSatellite,
      layerRoadNet
    ]);
    
    switch (view) {
    case 'satellite':
      mapInstance.setLayers(roadNetVisible ? [layerSatellite, layerRoadNet] : [layerSatellite]);
      
      break;
    default:
      mapInstance.setLayers([layerNormal]);
      
      break;
    }
  }, [mapInstance, mapLayers, view, roadNetVisible]);
}
