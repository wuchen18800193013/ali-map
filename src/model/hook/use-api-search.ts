import {
  useCallback
} from 'react';

import {
  IPlaceSearchResult,
  ISearchResult
} from '../types';

import useModelState from './_use-model-state';

export default function useApiSearch(): (keyword?: string) => Promise<ISearchResult[] | null> {
  const {
    mapApi
  } = useModelState();
  
  return useCallback(async (keyword?: string): Promise<ISearchResult[] | null> => new Promise<ISearchResult[] | null>(resolve => {
    if (!mapApi?.PlaceSearch || !keyword) {
      resolve(null);
      
      return;
    }
    
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    new mapApi.PlaceSearch({
      city: '全国', // 搜索所在城市，支持传入格式有：城市名、citycode 和 adcode
      extensions: 'complete'
    }).search(keyword, (_status: string, result: IPlaceSearchResult) => {
      resolve(result?.info === 'OK' && result.poiList?.pois ? result.poiList.pois.map(v => ({
        id: v.id,
        name: v.name,
        coords: [v.location.lng, v.location.lat]
      })) : null);
    });
  }), [mapApi]);
}
