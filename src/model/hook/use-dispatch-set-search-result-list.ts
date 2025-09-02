import {
  useCallback
} from 'react';

import {
  EAction
} from '../enum';
import {
  ISearchResult
} from '../types';

import useModelDispatch from './_use-model-dispatch';

export default function useDispatchSetSearchResultList(): (payload: ISearchResult[]) => void {
  const dispatch = useModelDispatch();
  
  return useCallback((payload: ISearchResult[]) => dispatch({
    type: EAction.SET_SEARCH_RESULT_LIST,
    payload
  }), [dispatch]);
}
