import {
  useCallback
} from 'react';

import {
  EAction
} from '../enum';

import useModelDispatch from './_use-model-dispatch';

export default function useDispatchSetMapLayers(): (payload: [AMap.TileLayer, AMap.TileLayer, AMap.TileLayer]) => void {
  const dispatch = useModelDispatch();
  
  return useCallback((payload: [AMap.TileLayer, AMap.TileLayer, AMap.TileLayer]) => dispatch({
    type: EAction.SET_MAP_LAYERS,
    payload
  }), [dispatch]);
}
