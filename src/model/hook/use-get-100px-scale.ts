import {
  useCallback
} from 'react';

import useMapInstance from './use-map-instance';

export default function useGet100pxScale(): (deviceRatio: number) => number {
  const mapInstance = useMapInstance();
  
  return useCallback((deviceRatio: number): number => {
    if (!mapInstance) {
      return 0;
    }
    
    // 定义两个像素点
    const p1 = new AMap.Pixel(0, 0);
    const p2 = new AMap.Pixel(100, 0);
    // 将像素点转换为经纬度坐标
    const lngLat1 = mapInstance.containerToLngLat(p1);
    const lngLat2 = mapInstance.containerToLngLat(p2);
    let distance = AMap.GeometryUtil.distance(lngLat1, lngLat2);
    
    distance = Math.floor((distance * 1000) / deviceRatio);
    
    return distance;
  }, [mapInstance]);
}
