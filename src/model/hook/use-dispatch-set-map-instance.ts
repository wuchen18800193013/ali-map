import {
  useCallback
} from 'react';

import {
  EAction
} from '../enum';

import useModelDispatch from './_use-model-dispatch';

export default function useDispatchSetMapInstance(): (payload: AMap.Map) => void {
  const dispatch = useModelDispatch();
  
  return useCallback((payload: AMap.Map) => dispatch({
    type: EAction.SET_MAP_INSTANCE,
    payload
  }), [dispatch]);
}
