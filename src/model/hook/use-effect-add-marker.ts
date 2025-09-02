import {
  useEffect
} from 'react';

import {
  SVG_MARKER
} from '../const';

import useModelState from './_use-model-state';

export default function useEffectAddMarker(): void {
  const {
    mapApi,
    mapInstance,
    marker
  } = useModelState();
  
  useEffect(() => {
    if (!mapInstance || !mapApi || !marker) {
      return;
    }
    
    const mapMarker = new mapApi.Marker({
      content: SVG_MARKER,
      position: marker.coords,
      offset: [-16, -30],
      label: {
        content: marker.address,
        offset: [0, -4],
        direction: 'horizontal'
      }
    });
    
    mapInstance.add(mapMarker);
    
    mapMarker.on('rightclick', e => { // 为 mapMarker 添加右键点击事件
      mapInstance.emit('rightclick', { // 手动触发地图的右键点击事件
        lnglat: e.lnglat,
        pixel: e.pixel,
        target: mapInstance,
        coords: marker.coords
      });
    });
    
    return () => mapInstance.remove(mapMarker);
  }, [mapApi, mapInstance, marker]);
}
