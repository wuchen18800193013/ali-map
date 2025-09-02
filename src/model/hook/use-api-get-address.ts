import {
  useCallback
} from 'react';

import {
  TCoords
} from '../types';

import useModelState from './_use-model-state';

export default function useApiGetAddress(): (coords: TCoords) => Promise<string> {
  const {
    mapApi
  } = useModelState();
  
  return useCallback((coords: TCoords): Promise<string> => new Promise<string>(resolve => {
    if (!mapApi?.Geocoder) {
      resolve('');
      
      return;
    }
    
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    new mapApi.Geocoder({
      extensions: 'base'
    }).getAddress(coords, (_status: string, info: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      resolve(info?.regeocode?.formattedAddress || '');
    });
  }), [mapApi]);
}
