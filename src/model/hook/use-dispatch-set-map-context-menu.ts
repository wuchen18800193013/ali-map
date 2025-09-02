import {
  useCallback
} from 'react';

import {
  EAction
} from '../enum';

import useModelDispatch from './_use-model-dispatch';

export default function useDispatchSetMapContextMenu(): (payload: AMap.ContextMenu | null) => void {
  const dispatch = useModelDispatch();
  
  return useCallback((payload: AMap.ContextMenu | null) => dispatch({
    type: EAction.SET_MAP_CONTEXT_MENU,
    payload
  }), [dispatch]);
}
