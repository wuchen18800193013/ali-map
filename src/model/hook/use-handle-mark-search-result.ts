import {
  useCallback
} from 'react';

import {
  ISearchResult
} from '../types';

import useModelState from './_use-model-state';
import useDispatchSetSearchKeyword from './use-dispatch-set-search-keyword';
import useDispatchSetMarker from './use-dispatch-set-marker';

export default function useHandleMarkSearchResult(): (searchResult: ISearchResult) => void {
  const {
    mapInstance
  } = useModelState();
  const dispatchSetSearchKeyword = useDispatchSetSearchKeyword();
  const dispatchSetMarker = useDispatchSetMarker();
  
  return useCallback((searchResult: ISearchResult): void => {
    dispatchSetSearchKeyword(searchResult.name);
    dispatchSetMarker({
      address: searchResult.name,
      coords: searchResult.coords
    });
    
    if (mapInstance) {
      setTimeout(() => {
        mapInstance.setCenter(searchResult.coords);
        mapInstance.setZoom(16);
      }, 250);
    }
  }, [mapInstance, dispatchSetSearchKeyword, dispatchSetMarker]);
}
