import {
  useCallback
} from 'react';

import {
  EAction
} from '../enum';
import {
  TMapView
} from '../types';

import useModelDispatch from './_use-model-dispatch';

export default function useDispatchSetView(): (payload: TMapView) => void {
  const dispatch = useModelDispatch();
  
  return useCallback((payload: TMapView) => dispatch({
    type: EAction.SET_VIEW,
    payload
  }), [dispatch]);
}
