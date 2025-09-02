import {
  useCallback
} from 'react';

import {
  EAction
} from '../enum';
import {
  TMapApi
} from '../types';

import useModelDispatch from './_use-model-dispatch';

export default function useDispatchSetMapInstance(): (payload: TMapApi) => void {
  const dispatch = useModelDispatch();
  
  return useCallback((payload: TMapApi) => dispatch({
    type: EAction.SET_MAP_API,
    payload
  }), [dispatch]);
}
