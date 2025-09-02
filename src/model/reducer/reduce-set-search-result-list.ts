import {
  produce
} from 'immer';

import {
  IModelState,
  ISearchResult
} from '../types';

export default function reduceSetSearchResultList(state: IModelState, payload: ISearchResult[]): IModelState {
  return produce(state, draft => {
    draft.searchResultList = payload;
  });
}
